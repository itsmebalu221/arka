uniform sampler3D field;
uniform sampler2D emblem, cloud;
uniform vec2 resolution;
in vec2 p;
out vec4 color;

float n(vec3 coord){return textureLod(field,coord/96.,0.).r;}
vec3 warp(vec3 v){return vec3(n(v),n(v+12.71),n(v-28.5))-.5;}
float clouds(vec3 x){
    float a=.52, total=0.;
    for(int i=0;i<7;i++){
        total+=a*n(x);
        x=x.zxy*2.08+vec3(8.,-9.,7.);
        a*=.5;
    }
    return total;
}
float jitter(){
    return fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
}
vec3 thermal(float power){
    vec3 warm=mix(vec3(1.,.273,.042),vec3(1.,.576,.168),smoothstep(.012,.84,power));
    return power*mix(warm,vec3(1.,.902,.675),smoothstep(.94,4.8,power));
}
vec3 accretion(){
    vec2 x=p-nucleus();
    vec2 view=rotate(roll())*x/plunge();
    float r=length(view);
    vec4 gas=texture(cloud,gl_FragCoord.xy/resolution);
    float power=.033+.81*ease(.45,6.8,t)+1.92*ease(6.4,7.55,t);
    vec2 disk=view/vec2(1.,sin(pitch()));
    float radius=length(disk);
    vec2 flow=rotate(.27*t+.84*log(radius+.06)+t*.061/(radius+.08))*disk;
    float lanes=clouds(vec3(flow*5.2,radius*26.-.17*t));
    float obscured=mix(.19,1.,gas.a);
    float feeder=exp((lanes-.51)*10.-radius*2.92)*power*.48/(.095+radius*4.6);
    float accreting=power*.0027/(sq(r)+.000044);
    float source=power*exp(-r*37.)*6.2;
    float streak=.15*exp(-abs(x.y)*211.-abs(x.x)*2.8)+.044*exp(-abs(x.y)*36.-abs(x.x)*3.7);
    float dust=clouds(vec3(flow*2.9,1.+.03*t));
    vec3 column=vec3(view*1.48+vec2(.08*t,-.027*t),1.84+.047*t);
    column+=warp(column)*1.55;
    float filament=clouds(column*2.5+warp(column*6.)*.34);
    float density=exp((filament-.52)*10.);
    float scattering=(1.-exp(-density*.64))*.021/(.14+r*r);
    vec3 glow=gas.rgb*(.51+1.9*dust*dust);
    glow+=vec3(1.,.513,.245)*scattering*(.34+power)*(.18+1.26*dust);
    glow*=exp(-density*.32*smoothstep(.035,.28,r));
    glow+=thermal(feeder)*obscured;
    glow+=vec3(1.,.825,.574)*(source+accreting+power*streak)*sqrt(obscured);
    return glow*exp(-density*.36*smoothstep(.026,.38,r))*smoothstep(.0,1.43,t);
}

// Magnetic shear on a rotating spherical surface. Dark umbrae sit inside
// bright active regions and warp the fine photospheric convection pattern.
vec3 photosphere(vec3 normal){
    float limb=.19+.89*sqrt(max(0.,normal.z));
    normal.xz=rotate(.075*t-.89)*normal.xz;
    vec3 cell=normal*5.9;
    vec3 drift=warp(cell*.65+t*.081);
    cell+=drift*.91;
    float region=clouds(cell);
    vec3 eddy=warp(cell*2.84+t*.131);
    vec3 filaments=cell*2.35+eddy*1.35;
    float ridge=abs(clouds(filaments)-.49);
    float grain=clouds(cell*15.2+eddy*3.8+t*.22);
    float pores=n(cell*85.+3.*eddy+t*.28);
    float lattice=clouds(cell*29.73+eddy*2.62+t*.13);
    float intergranular=smoothstep(.33,.54,lattice);
    float channels=exp(-ridge*77.)*smoothstep(.43,.69,region);
    float spots=smoothstep(.28,.411,region+.04*grain);
    float flux=exp((region-.532)*5.47+(grain-.5)*4.6+(pores-.5)*1.36);
    float energy=(.032+spots*.99)*flux+channels*2.4;
    return thermal(.397*energy*limb*(.61+.53*intergranular));
}

vec3 corona(vec2 uv,float r){
    float z0=sqrt(max(0.,1.-r*r));
    float dz=(r<1. ? .24 : 1.88)/60.;
    float z=(r<1. ? z0 : -.94)+dz*(.43+.14*jitter());
    float emission=0., scattered=0.;
    for(int i=0;i<60;i++,z+=dz){
        vec3 point=vec3(uv,z);
        float distance=length(point);
        vec3 radial=point/distance;
        float altitude=max(0.,distance-1.);
        vec3 bend=warp(radial*3.12+t*.035);
        vec3 flow=radial*(1.+altitude*.05)+bend*altitude*.25;
        flow.y-=altitude*(flow.y*.22-.053);
        vec3 filaments=flow*36.+warp(flow*8.+t*.083)*.99;
        float plume=n(filaments-altitude*1.7-t*.084);
        float fine=n(filaments*3.4+warp(flow*24.+t*.12));
        float strength=plume*fine;
        emission+=dz*(exp(-altitude*114.)*1.84+10.*pow(strength,3.)*exp(-altitude*22.));
        float streamer=n(flow*6.+bend*.53);
        scattered+=dz*pow(streamer,4.)*(.04+strength*strength*6.)*exp(-altitude*5.);
    }
    return thermal(emission*(r<1. ? .33 : 2.28)+scattered*.31)*(1.-smoothstep(1.84,2.42,r));
}

// Varying thickness around the brand strokes controls how fast the
// material cools. The alpha channel stores the distance to the mould.
vec3 castMetal(vec2 q,vec4 stamp,float phase,float detail){
    vec3 normal=normalize(vec3(stamp.gb*2.-1.,.69));
    vec3 reflected=reflect(vec3(0.,0.,-1.),normal);
    float sweep=(t-19.99)*.71;
    float bevel=pow(max(0.,dot(reflected,normalize(vec3(-.31,.84,.44)))),6.);
    float strip=exp(-sq((q.x-.48*q.y+.22*reflected.x-sweep)*8.));
    float studio=.28+.14*sin(17.*q.y+5.*q.x+reflected.y*2.9)+.072*cos(22.*q.x)-.14*normal.y;
    vec3 metal=vec3(1.,.537,.134)*(studio+.16*detail)+vec3(1.,.846,.532)*(bevel*1.46+strip*1.43);
    float melt=exp(-max(0.,phase)*1.26);
    float hot=(.13+2.67*detail*detail+1.41*length(normal.xy))*melt;
    return stamp.r*(metal+thermal(hot));
}

vec3 birth(vec2 pixel){
    vec2 uv=(pixel-sunCentre())/sunRadius();
    float r=length(uv);
    if (abs(r-1.)<.014) {
        float fray=clouds(vec3(uv*216.,.49*t))-.5;
        uv*=1.+fray*.006*(1.-smoothstep(.005,.014,abs(r-1.)));
        r=length(uv);
    }
    vec2 q=pixel*logoScale();
    vec3 sun=vec3(0);
    if(t<18.7 && r<2.42){
        if(r<1.)sun=photosphere(vec3(uv,sqrt(max(0.,1.-r*r))));
        if(r>.83)sun+=corona(uv,r)*smoothstep(.83,1.,r);
        sun+=vec3(1.,.584,.219)*.25*exp(-abs(r-1.)*146.);
        sun+=vec3(1.,.455,.109)*.073*exp(-abs(r-1.)*6.4);
    }
    if(t<12.55)return sun;
    // As the pressure drops, convection opens fissures in the bright gas.
    // The same filaments feed the still-hot strokes beneath the surface.
    vec3 coord=vec3(q*6.9,2.3+.154*(t-14.));
    coord+=warp(coord*.64)*1.27;
    float noise=clouds(coord);
    float fine=clouds(coord*5.7);
    float detail=.71*noise+.29*fine;
    float pressure=1.-ease(13.3,17.42,t);
    vec2 turbulence=warp(coord*2.62).xy;
    vec2 flow=q+pressure*(turbulence*.072+.058*(detail-.5)*vec2(q.y,-q.x));
    vec4 stamp=textureLod(emblem,flow+.5,0.);
    float phase=t-formation(q,detail)-2.94*(detail-.5);
    float along=stamp.a;
    float crack=phase+along*.32+.69;
    float remaining=1.-smoothstep(-.92,.41,crack);
    float heating=exp(-sq((crack+.51)*3.84))*ease(12.79,14.95,t);
    vec3 molten=castMetal(q,stamp,phase,fine);
    float expose=smoothstep(-.51,.57,phase+.28*along);
    float fog=(.066+.78*along*along)*exp((noise-.5)*7.)*exp(-abs(phase)*1.18);
    float shell=1.-smoothstep(.432,.794,length(q)+.14*(noise-.5));
    vec3 embers=thermal(shell*(.39*fog+heating*.52));
    return sun*remaining*(1.-.83*expose*stamp.r)+(molten*expose+embers)*ease(12.75,14.38,t);
}


// Supersonic pass. A concentrated head sheds an uneven filament wake,
// followed by a shorter fragment on a diverging trajectory.
vec3 bolide(vec2 q,float age,float speed,float offset){
    float x=dot(q,transit), y=dot(q,transverse);
    float behind=age*speed-x;
    float trail=max(0.,behind);
    float across=y-offset;
    float d=sq(behind)+sq(across);
    float smoke=clouds(vec3(9.*x-7.*age,across*35.,age*4.));
    float width=.0024+(.017+smoke*.026)*trail;
    float wobble=across+.016*trail*(smoke-.5);
    float wake=exp(-abs(wobble)/width-trail*1.72)*smoothstep(-.006,.011,behind);
    float bow=exp(-abs(behind-abs(across)*2.67)*154.-trail*17.);
    float beam=exp(-abs(across)*253.-abs(behind)*2.8);
    vec3 head=vec3(1.,.932,.747)*(.0019/(d+.00012)+beam*1.94+bow*.46);
    return head+vec3(1.,.53,.155)*wake*exp(5.1*smoke-1.56);
}
vec3 strike(vec2 q){
    float age=meteorTime();
    float along=dot(q,transit);
    float a=max(0.,age);
    float wave=flash();
    vec3 burst=bolide(q,age,10.8,0.);
    burst+=bolide(q,age+.071,13.8,.068-.064*along)*.115;
    burst+=bolide(q,age-.034,11.65,-.014-.038*along)*.26;
    float flare=exp(-abs(q.y)*109.-abs(q.x)*1.8);
    float diffuse=.065/(.018+dot(q,q));
    float front=smoothstep(-.06,.14,age*10.8-along);
    float rim=textureLod(emblem,q*logoScale()+.5,2.).r;
    burst+=vec3(1.,.815,.45)*wave*(diffuse+flare*1.42+rim*5.1*front);
    return burst*ease(-.41,-.29,age)*(1.-ease(.32,.51,a));
}
void main(){
    vec3 light=t<7.6?accretion():birth(p);
    vec2 fromCore=p-nucleus();
    float pulse=ignition();
    light+=vec3(1.,.886,.657)*pulse*(.81+4.42/(.22+dot(fromCore,fromCore)));
    if(meteorTime()>-.41){
        light*=1.-quench(p);
        if(meteorTime()<.51)light+=strike(p);
    }
    color=vec4(light,1.);
}
