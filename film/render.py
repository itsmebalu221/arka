"""Offline OpenGL renderer. Run from repository root with Python 3.10+."""
import argparse
from pathlib import Path
import time

import imageio_ffmpeg
import moderngl as gl
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, distance_transform_edt

parser = argparse.ArgumentParser()
parser.add_argument("--height", type=int, default=1080)
parser.add_argument("--samples", type=int, default=2)
parser.add_argument("--shots", type=float, nargs="+")
parser.add_argument("--review", action="store_true")
parser.add_argument("--portrait", action="store_true")
options = parser.parse_args()
height = options.height
width = 2*round(height * (9/16 if options.portrait else 16/9)/2)
suffix = "-mobile" if options.portrait else ""
folder = Path(__file__).parent
out = Path("public/intro")
out.mkdir(exist_ok=True)
rng = np.random.default_rng(7204)
ctx = gl.create_standalone_context()
screen = """
#version 330
uniform float aspect;
uniform float framing;
out vec2 p;
void main(){
    vec2 corner=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
    p=corner*vec2(aspect,1.)*framing;
    gl_Position=vec4(corner,0,1);
}
"""
spark = """
#version 330
in vec3 radiance;
out vec4 color;
void main(){
    vec2 d=gl_PointCoord-.5;
    color=vec4(radiance*exp(-13.*dot(d,d)),1.);
}
"""
def shader(name):
    shared = (folder/"sequence.glsl").read_text()
    return "#version 330\n" + shared + (folder/name).read_text()


matter = ctx.program(vertex_shader=screen, fragment_shader=shader("matter.frag"))
grade = ctx.program(vertex_shader=screen, fragment_shader=shader("grade.frag"))
dust = ctx.program(vertex_shader=shader("dust.vert"), fragment_shader=spark)
nebula = ctx.program(vertex_shader=screen, fragment_shader=shader("nebula.frag"))
for program in [matter, grade, dust, nebula]:
    program["aspect"] = width/height
grade["framing"] = 1.
nebula["framing"] = matter["framing"] = dust["framing"] = 1.92 if options.portrait else 1.
dust["height"] = height
noise = ctx.texture3d((96,96,96), 1, rng.integers(256,size=(96,96,96),dtype=np.uint8).tobytes())
noise.use(0)
matter["field"] = nebula["field"] = 0
cloud = ctx.texture((width*2//3,height*2//3),4,dtype="f2")
cloud.repeat_x = cloud.repeat_y = False
cloud.use(3)
gas = ctx.framebuffer([cloud])
volume = ctx.vertex_array(nebula,[])
matter["cloud"] = 3
matter["resolution"] = (width,height)

# Use the large wordmark for the centre instead of enlarging the icon's tiny type.
original = Image.open("public/logos/orbit.webp").getchannel("A")
y,x = np.mgrid[:256,:256]
mask = np.array(original)
mask[np.hypot(x-127.5,y-127.5)<75] = 0
artwork = Image.fromarray(mask).resize((1024,1024),Image.Resampling.LANCZOS)
letters = Image.open("public/logos/arka.webp").getchannel("A").crop((5,3,596,164))
letters = letters.resize((537,146),Image.Resampling.LANCZOS)
artwork.paste(letters, ((1024-letters.width)//2,(1024-letters.height)//2))
mask = np.array(artwork)[::-1]/255.
dy,dx = np.gradient(gaussian_filter(mask,3.))
distance = distance_transform_edt(mask < .48)
surface = np.stack((mask,.5-4*dx,.5-4*dy,np.exp(-distance/19.)),axis=-1)
emblem = ctx.texture((1024,1024),4,(surface.clip(0,1)*255).astype("u1").tobytes())
emblem.repeat_x = emblem.repeat_y = False
emblem.build_mipmaps()
emblem.use(1)
grade["emblem"] = 1
grade["screenScale"] = matter["framing"].value
matter["emblem"] = 1
positions = np.argwhere(mask>.64)[:,::-1]/1024.-.5
particles = np.column_stack((rng.random((164000,4)),rng.choice(positions,164000))).astype("f4")
points = ctx.vertex_array(dust,[(ctx.buffer(particles.tobytes()),"4f 2f","seed","target")])
scene = ctx.vertex_array(matter,[])
finish = ctx.vertex_array(grade,[])
hdr = ctx.texture((width,height),4,dtype="f2")
hdr.repeat_x = hdr.repeat_y = False
hdr.use(2)
grade["plate"] = 2
linear = ctx.framebuffer([hdr])
output = ctx.simple_framebuffer((width,height),components=3)
ctx.blend_func = gl.ONE, gl.ONE

def frame(t):
    if t < 7.6:
        gas.use()
        nebula["t"] = t
        volume.render(vertices=3)
    linear.use()
    linear.clear()
    grade["t"] = matter["t"] = dust["t"] = t
    scene.render(vertices=3)
    ctx.enable(gl.PROGRAM_POINT_SIZE | gl.BLEND)
    points.render(gl.POINTS)
    ctx.disable(gl.BLEND)
    hdr.build_mipmaps()
    output.use()
    finish.render(vertices=3)
    return np.frombuffer(output.read(components=3),dtype="u1").reshape(height,width,3)[::-1]

def review():
    Path(".next").mkdir(exist_ok=True)
    tile = (180,320) if options.portrait else (320,180)
    sheet = Image.new("RGB",(4*tile[0],4*tile[1]))
    for i,t in enumerate([1.5,3.6,6.45,7.35,8.9,10.5,12.55,13.95,14.85,15.5,16.2,17.25,19.9,22.04,22.42,23.05]):
        shot = Image.fromarray(frame(t))
        sheet.paste(shot.resize(tile),(tile[0]*(i%4),tile[1]*(i//4)))
    sheet.save(".next/film-review.jpg",quality=96)

def render():
    writer = imageio_ffmpeg.write_frames(str(out/f"sunbirth{suffix}.mp4"),(width,height),fps=24,
        codec="libx264",quality=None,macro_block_size=1,output_params=[
            "-crf","17","-preset","fast","-threads","3","-movflags","+faststart"])
    writer.send(None)
    start = time.monotonic()
    for i in range(26*24):
        samples = options.samples if 8*24<=i<18*24 else 1
        if 9*24<=i<12.5*24:
            samples = max(3,samples)
        if 21.5*24<=i<23.5*24:
            samples = max(5,samples)
        images = [frame((i+.5*j/samples)/24) for j in range(samples)]
        pixels = images[0] if samples==1 else np.mean(images,axis=0,dtype=np.float32).astype("u1")
        writer.send(pixels.tobytes())
        if i%24==0:
            print(i,round(time.monotonic()-start,1),flush=True)
    writer.close()
    Image.fromarray(pixels).save(out/f"ivory{suffix}.webp",lossless=True)

if options.shots:
    Path(".next").mkdir(exist_ok=True)
    for t in options.shots:
        Image.fromarray(frame(t)).save(f".next/sun{t}.jpg",quality=97)
elif options.review:
    review()
else:
    render()
