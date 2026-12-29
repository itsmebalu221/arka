in vec4 seed;
in vec2 target;
uniform float aspect,height,framing;
out vec3 radiance;

vec2 prominence(float bundle){
    float az=bundle*2.39996+.124*sin(bundle*1.61);
    float size=.017+.086*pow(fract(bundle*.3824),1.5);
    if(bundle==0.){az=1.287;size=.114;}
    float arc=3.14159*seed.y;
    float layer=seed.z;
    float strand=floor(layer*32.);
    float twist=sin(4.*arc+layer*8.+.67*t)+.32*sin(11.*arc+.44*t+strand*.91);
    float filament=sin(.95*strand+3.*arc-t*.86);
    layer+=.23*twist+.16*filament+.29*(seed.x-.5);
    float rise=sin(arc)*size*(.73+.23*sin(t*.87+bundle)+.39*layer);
    float bend=cos(arc)*size*(.55+.19*layer);
    az+=.086*size*(twist+.28*filament)+bend+.034*(t-9.)+rise*(.24*cos(3.*arc+t*.62)+.61*sin(bundle+t*.48));
    float r=.992+rise+.003*sin(12.*arc+bundle+1.28*t)+.003*seed.w+.004*sin(18.*arc+.64*t+3.*layer);
    return r*vec2(cos(az),sin(az));
}
void main(){
    vec2 pos=vec2(10.);
    float size=1.;
    radiance=vec3(0.);
    float zoom=sunRadius();
    float distanceZ=.6+seed.z*7.;
    if(gl_VertexID<9000 && t<16.){
        pos=(seed.xy-.5)*17./distanceZ;
        pos+=vec2(-.016,.011)*t/distanceZ;
        float visibility=t<7.6?1.-ease(6.1,7.57,t):smoothstep(1.,1.05,length((pos-sunCentre())/zoom));
        float power=.003+pow(seed.w,15.)*.55;
        size=1.04+power+1./distanceZ;
        radiance=vec3(1.,.948,.863)*power*visibility*smoothstep(0.,2.,t)*(1.-ease(12.,16.,t));
    }else if(t<7.6){
        float r=pow(seed.x,1.38)*2.8+.031;
        float theta=seed.y*tau+t*.24+.43*log(r)+(.081*t+.15)/(.28+r);
        vec3 v=vec3(r*cos(theta),(seed.z-.5)*(.12+.4*r),r*sin(theta));
        v.yz=rotate(pitch())*v.yz;
        pos=nucleus()+rotate(-roll())*v.xy*plunge()/(1.-.09*v.z);
        size=.82+seed.w+.28*v.z;
        float power=pow(seed.w,25.)*.035/(.13+r*r);
        radiance=vec3(1.,.69,.33)*power*ease(.5,4.9,t);
    }else if(gl_VertexID>=9000 && t<15.76){
        bool detail=gl_VertexID>=84000;
        vec2 loop=prominence(detail ? 0. : floor(seed.x*38.));
        pos=sunCentre()+loop*zoom;
        size=1.21+.66*zoom;
        float weight=(.28+.72*seed.z)*(.04+.47*pow(seed.w,4.));
        weight*=.17+.64*sq(sin(12.5*seed.z+3.*seed.y+.43*t));
        if(detail)weight*=.247*(1.-ease(10.1,12.5,t));
        radiance=vec3(1.,.419,.082)*weight*(1.-ease(12.56,15.64,t));
    }
    if(t>13. && t<22.6 && gl_VertexID>=84000){
        // Gas released from the actual strokes, with parallax in the ejecta.
        float age=t-(formation(target,seed.w)-.96+seed.x*.31);
        float a=max(0.,age);
        float scale=1.+a*(.086+.33*seed.x);
        vec2 normal=normalize(target+vec2(.04));
        vec2 drift=(seed.yz-.5)*.22;
        pos=(rotate(a*.105)*target+a*(drift+.04*normal))*scale/logoScale();
        size=.84+seed.z*1.19+min(4.,(scale-1.)*.56);
        float flux=pow(seed.x,13.)*.26*smoothstep(0.,.13,age)*exp(-a*(1.13+.76*seed.y));
        radiance=vec3(1.,.569,.175)*flux*(1.-ease(20.8,22.34,t));
    }
    if(t>21.86 && t<23.92 && gl_VertexID<29000){
        // Fragmentation concentrates around the two rim strikes and the type.
        float collision=(floor(seed.x*3.)-1.)*.43;
        float struck=collision+target.y*.068;
        float age=t-impact-struck/meteorSpeed-seed.z*.046;
        float a=max(0.,age);
        float velocity=.35+pow(seed.y,2.)*4.91;
        float side=(seed.w-.5)*(.63+2.47*seed.z);
        float travel=(1.-exp(-a*1.84))*.543;
        float depth=1.+a*(seed.z-.32)*2.22;
        pos=(transit*(struck+velocity*travel)+transverse*(side*travel+target.x*.024))*depth;
        size=1.+1.6*seed.z+seed.y*depth;
        float sparks=smoothstep(0.,.011,age)*exp(-a*(5.4+6.*seed.y));
        radiance=vec3(1.,.571,.173)*pow(seed.z,8.)*sparks*1.22*(1.-ease(23.,23.76,t));
    }
    gl_Position=vec4(vec2(pos.x/aspect,pos.y)/framing,0.,1.);
    gl_PointSize=max(1.,size*height/(790.*sqrt(framing)));
}
