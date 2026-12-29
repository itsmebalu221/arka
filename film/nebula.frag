// Integrate light towards the observer through a tilted, rotating dust cloud.
// The sampling interval contracts near the midplane to resolve the dust lanes.
uniform sampler3D field;
in vec2 p;
out vec4 color;
float n(vec3 v){return textureLod(field,v/96.,0.).r;}
float jitter(){
    return fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
}
void main(){
    vec2 screen=rotate(roll())*(p-nucleus())/plunge();
    float a=pitch(), s=sin(a), c=cos(a);
    float zHit=clamp(-screen.y*c/s,-1.85,1.85);
    float grain=jitter();
    float trans=1., total=0.;
    vec3 sum=vec3(0);
    float heating=ease(.5,7.52,t);
    float collapse=.42*heating;
    const int steps=80;
    for(int i=0;i<steps;++i){
        float u=(float(i)+grain)*2./float(steps)-1.;
        float z=zHit*(1.-u*u)-u*(.74+2.96*abs(u));
        float dz=(.74+5.92*abs(u)+2.*u*zHit)*2./float(steps);
        vec3 v=vec3(screen*(1.-.092*z),z);
        v.yz=mat2(c,-s,s,c)*v.yz;
        float r=length(v.xz);
        float d=length(v);
        if(d>3.45) continue;
        float falloff=1.-smoothstep(1.9,3.45,d);
        // Differential rotation shears the cloud, with a small radial inflow.
        v.xz=rotate(.21*t+.32*log(.06+r)+(.085*t+.11*heating)/(.3+r))*v.xz;
        vec3 w=v*(1.+collapse/(.5+d));
        float thick=.054+.17*r;
        float layer=v.y/thick;
        w.y*=1.73;
        w*=2.06;
        vec3 fold=vec3(n(w),n(w+24.),n(w-19.))-.5;
        w+=.81*fold;
        float f=.48*n(w*1.78)+.25*n(w*3.8)+.14*n(w*8.13)+.08*n(w*17.2)+.05*n(w*38.);
        float clump=exp((f-.55)*11.3);
        float dust=exp(-sq(layer+.96*fold.x)*.92);
        float envelope=.40+1.5*dust;
        float mass=falloff*clump*envelope*dz;
        float opacity=exp(-mass*(.55+1.24*dust));
        float flux=(.0018+.047*heating+.13*ignition())/(.001+pow(d,2.46));
        float hot=1.-smoothstep(.05,.69,d);
        vec3 tint=mix(vec3(1.,.45,.115),vec3(1.,.876,.59),hot);
        float scattering=(.65+.35*v.z/(d+.01))*exp(-.63*clump*dust);
        float incident=flux*(.22+.78*dust)*scattering;
        float gas=exp(-abs(layer)*5.)*flux*(.6+clump)*.28;
        sum+=trans*(1.-opacity)*tint*(incident+gas);
        if(z>0.)total+=mass;
        trans*=opacity;
    }
    color=vec4(sum,exp(-total));
}
