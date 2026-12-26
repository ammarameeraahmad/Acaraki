#include <HX711.h>
#include <Preferences.h>
HX711 scale;
Preferences config;
float factor;
long zero;
int stage=0, stable=0;
bool fault=false;
bool pressed(int pin){
  if(digitalRead(pin)) return false;
  delay(30);
  if(digitalRead(pin)) return false;
  while(!digitalRead(pin)) delay(10);
  return true;
}
void setup(){
  Serial.begin(115200);
  pinMode(25,INPUT_PULLUP);
  pinMode(26,INPUT_PULLUP);
  scale.begin(19,18);
  config.begin("brew",false);
  factor=config.getFloat("factor",0);
  Serial.println("Empty platform: send z then place 1000 g and send k. With calibrated scale, place empty cup and press 25.");
}
bool referenced=false;
void loop(){
  if(fault || stage==3){delay(100);return;}
  long sum=0;
  for(int i=0;i<10;i++){
    if(!scale.wait_ready_timeout(500)){
      Serial.println("HOLD: sensor");fault=true;return;
    }
    sum+=scale.read();
  }
  long raw=sum/10;
  if(!stage){
    int c=Serial.read();
    if(c=='z'){zero=raw;referenced=true;Serial.println("Zero captured");}
    if(c=='k' && referenced && abs(raw-zero)>1000){
      factor=(raw-zero)/1000.0f;
      config.putFloat("factor",factor);
      referenced=false;
      Serial.println(factor);
    }
    if(factor && !referenced && pressed(25)){zero=raw;stage=1;}
    return;
  }
  float mass=(raw-zero)/factor;
  int target=stage==1?700:1000;
  Serial.printf("%d,%.2f,%d\n",stage,mass,target);
  if(mass>target+2 || mass< (stage==1?-2:696)){
    fault=true; Serial.println("HOLD: mass");return;
  }
  stable=abs(mass-target)<=2?min(stable+1,3):0;
  if(stable==3 && pressed(26)){
    stage++;stable=0;
    if(stage==3) Serial.println("HOLD: QC");
  }
}
