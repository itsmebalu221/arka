uniform sampler2D plate;
uniform sampler2D emblem;
uniform float aspect,screenScale;
in vec2 p;
out vec4 color;

void main(){
    vec2 uv=p/vec2(aspect,1.)*.5+.5;
    vec2 q=p*screenScale;
    vec3 light=textureLod(plate,uv,0.).rgb;
    for(int i=2;i<=8;i++){
        vec3 bloom=textureLod(plate,uv,float(i)).rgb;
        light+=min(bloom,vec3(6.))*(.034+.013*float(i)/8.);
    }
    light*=1.-.78*dot(uv-.5,uv-.5);
    float wipe=quench(q);
    vec3 mapped=clamp((light*(2.51*light+.03))/(light*(2.43*light+.59)+.14),0.,1.);
    float mask=texture(emblem,q*logoScale()+.5).r;
    vec3 ivory=vec3(246.,241.,227.)/255.;
    vec3 flatMark=ivory*mask*wipe;
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy+floor(t*24.),vec2(.06711056,.00583715))))-.5;
    vec3 display=pow(mapped,vec3(.4545));
    display+=grain*.014*smoothstep(.01,.16,display.r)*(1.-wipe);
    color=vec4(flatMark+(1.-flatMark)*display,1.);
}
