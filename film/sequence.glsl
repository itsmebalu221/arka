uniform float t;
const float tau=6.2831853;
const vec2 transit=vec2(.92491,-.38019);
const vec2 transverse=vec2(.38019,.92491);
const float impact=22.333333;
// Stretch travel time without prolonging the peak of the flash.
const float meteorRate=.3125;
const float meteorSpeed=10.8*meteorRate;
float meteorTime(){return (t-impact)*meteorRate;}

mat2 rotate(float radians){
    float c=cos(radians), s=sin(radians);
    return mat2(c,s,-s,c);
}
float ease(float a,float b,float x){
    float u=clamp((x-a)/(b-a),0.,1.);
    return u*u*u*(10.+u*(6.*u-15.));
}
float sq(float x){return x*x;}
float ignition(){return exp(-abs(t-7.6)*(t<7.6?7.75:5.6));}
float retreat(){return ease(8.,14.65,t);}
float logoScale(){return .722+.195*ease(14.,21.9,t);}
float sunRadius(){
    return (.499+3.9*pow(1.-retreat(),2.5))/logoScale();
}
vec2 sunCentre(){
    float close=1.-retreat();
    float r=sunRadius()-.499/logoScale();
    return vec2(-r*.29+.13*close,r*(-.99)+close*(-.12+.275*(t-9.)));
}
float formation(vec2 q,float grain){
    return 15.33+1.54*dot(q,vec2(.89,.45))+1.43*grain+1.25*length(q);
}
vec2 nucleus(){
    float drift=1.-ease(-1.,7.58,t);
    return vec2(.46,-.186)*drift;
}
float plunge(){return 1.+.052*t+.84*ease(3.,7.74,t);}
float roll(){return .37-.051*t;}
float pitch(){return .22+.34*ease(0.,8.,t);}
float flash(){return exp(-abs(t-impact)*(t<impact?26.:8.));}
float quench(vec2 q){
    return smoothstep(-.22,.19,meteorTime()*8.4-dot(q,transit)-.48);
}
