import{c as w,C as z}from"./ComponentGuide-x3C1D2u2.js";import{c as h,_ as b,X as C,a as o,g as I,t as g,f as i,i as V,r as S,m as M,h as c,b as y,j as T,n as B,F as v,d as m,o as l,e as x,w as k}from"./index-M18G--1w.js";const E={name:"at-sign",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8",key:"7n84p3"}]]},D=h(E);const U={name:"eye-off",size:24,node:[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]},F=h(U);const q={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]},A=h(q);const N={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]},P=h(N),j={components:{Eye:A,EyeOff:F,X:C},inheritAttrs:!1,props:{modelValue:{type:[String,Number],default:""},type:{type:String,default:"text"},size:{type:String,default:"medium"},placeholder:{type:String,default:""},disabled:Boolean,readonly:Boolean,clearable:Boolean,maxlength:{type:Number,default:void 0},status:{type:String,default:"default"},label:{type:String,default:""},required:Boolean,helperText:{type:String,default:""},errorMessage:{type:String,default:""},showCount:Boolean,passwordToggle:Boolean},emits:["update:modelValue","input","change","focus","blur","clear"],data(){return{uid:w("input"),visible:!1}},computed:{value(){return String(this.modelValue??"")},message(){return this.errorMessage||this.helperText}},methods:{clear(){this.$emit("update:modelValue",""),this.$emit("clear"),this.$refs.control?.focus()},update(s){this.$emit("update:modelValue",s.target.value),this.$emit("input",s)}}},L=["for"],G={key:0,"aria-hidden":"true"},$={key:0,class:"base-input__icon"},X=["id","type","value","placeholder","disabled","readonly","required","maxlength","aria-invalid","aria-describedby"],H=["disabled","aria-label"],O={key:3,class:"base-input__icon"},R={key:1,class:"base-input__meta"},J=["id"],K={key:1,class:"base-input__count"};function Q(s,t,a,f,n,r){const u=m("X");return l(),o("div",{class:B(["base-input",`base-input--${a.size}`])},[a.label?(l(),o("label",{key:0,class:"base-input__label",for:s.$attrs.id??n.uid},[I(g(a.label)+" ",1),a.required?(l(),o("span",G,"*")):i("",!0)],8,L)):i("",!0),V("div",{class:B(["base-input__field",{"base-input__field--error":a.status==="error"||a.errorMessage,"base-input__field--success":a.status==="success","base-input__field--disabled":a.disabled,"base-input__field--readonly":a.readonly,"base-input__field--focused":s.$attrs["data-demo-state"]==="focus"}])},[s.$slots.prefix?(l(),o("span",$,[S(s.$slots,"prefix",{},void 0)])):i("",!0),V("input",M(s.$attrs,{id:s.$attrs.id??n.uid,ref:"control",class:"base-input__control",type:a.type==="password"&&n.visible?"text":a.type,value:r.value,placeholder:a.placeholder,disabled:a.disabled,readonly:a.readonly,required:a.required,maxlength:a.maxlength,"aria-invalid":a.status==="error"||!!a.errorMessage||void 0,"aria-describedby":[s.$attrs["aria-describedby"],r.message&&n.uid+"-message"].filter(Boolean).join(" ")||void 0,onInput:t[0]||(t[0]=(...e)=>r.update&&r.update(...e)),onChange:t[1]||(t[1]=e=>s.$emit("change",e)),onFocus:t[2]||(t[2]=e=>s.$emit("focus",e)),onBlur:t[3]||(t[3]=e=>s.$emit("blur",e))}),null,16,X),a.clearable&&r.value&&!a.disabled&&!a.readonly?(l(),o("button",{key:1,class:"base-input__action",type:"button","aria-label":"입력 지우기",onClick:t[4]||(t[4]=(...e)=>r.clear&&r.clear(...e))},[c(u,{size:15,"aria-hidden":"true"})])):i("",!0),a.type==="password"&&a.passwordToggle?(l(),o("button",{key:2,class:"base-input__action",type:"button",disabled:a.disabled,"aria-label":n.visible?"비밀번호 숨기기":"비밀번호 보기",onClick:t[5]||(t[5]=e=>n.visible=!n.visible)},[(l(),y(T(n.visible?"EyeOff":"Eye"),{size:16,"aria-hidden":"true"}))],8,H)):i("",!0),s.$slots.suffix?(l(),o("span",O,[S(s.$slots,"suffix",{},void 0)])):i("",!0)],2),r.message||a.showCount?(l(),o("div",R,[r.message?(l(),o("p",{key:0,id:n.uid+"-message",class:B({"base-input__error":a.errorMessage})},g(r.message),11,J)):i("",!0),a.showCount?(l(),o("span",K,[I(g(r.value.length),1),a.maxlength!=null?(l(),o(v,{key:0},[I(" / "+g(a.maxlength),1)],64)):i("",!0)])):i("",!0)])):i("",!0)],2)}const _=b(j,[["render",Q],["__scopeId","data-v-9e022c88"]]),W={components:{BaseInput:_},data(){return{examples:[{label:"Default",value:""},{label:"Placeholder",value:"",placeholder:"이름을 입력하세요"},{label:"Value",value:"Publishing Guide"}]}}},Y={class:"demo"};function Z(s,t,a,f,n,r){const u=m("BaseInput");return l(),o("div",Y,[(l(!0),o(v,null,x(n.examples,e=>(l(),y(u,{key:e.label,modelValue:e.value,"onUpdate:modelValue":d=>e.value=d,label:e.label,placeholder:e.placeholder},null,8,["modelValue","onUpdate:modelValue","label","placeholder"]))),128))])}const ee=b(W,[["render",Z],["__scopeId","data-v-d76eae29"]]),ae=`<script>
import BaseInput from '../../components/ui/BaseInput.vue'

export default {
  components: { BaseInput },
  data() {
    return {
      examples: [
        { label: 'Default', value: '' },
        { label: 'Placeholder', value: '', placeholder: '이름을 입력하세요' },
        { label: 'Value', value: 'Publishing Guide' },
      ],
    }
  },
}
<\/script>

<template>
  <div class="demo">
    <BaseInput v-for="item in examples" :key="item.label" v-model="item.value"
      :label="item.label" :placeholder="item.placeholder" />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  gap: 16px;
  align-items: end;
}
</style>
`,ne={components:{BaseInput:_},data(){return{values:{small:"",medium:"",large:""}}}},te={class:"demo"};function le(s,t,a,f,n,r){const u=m("BaseInput");return l(),o("div",te,[(l(),o(v,null,x({small:"Small",medium:"Medium",large:"Large"},(e,d)=>c(u,{key:d,modelValue:n.values[d],"onUpdate:modelValue":p=>n.values[d]=p,size:d,label:e,placeholder:e},null,8,["modelValue","onUpdate:modelValue","size","label","placeholder"])),64))])}const se=b(ne,[["render",le],["__scopeId","data-v-30bb9a4d"]]),oe=`<script>
import BaseInput from '../../components/ui/BaseInput.vue'

export default {
  components: { BaseInput },
  data() {
    return {
      values: { small: '', medium: '', large: '' },
    }
  },
}
<\/script>

<template>
  <div class="demo">
    <BaseInput v-for="(label, size) in { small: 'Small', medium: 'Medium', large: 'Large' }" :key="size"
      v-model="values[size]" :size="size" :label="label" :placeholder="label" />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  gap: 16px;
  align-items: end;
}
</style>
`,re={components:{BaseInput:_},data(){return{examples:[{label:"Default",value:""},{label:"Focus",value:"",state:"focus"},{label:"Disabled",value:"비활성화",disabled:!0},{label:"Readonly",value:"읽기 전용",readonly:!0},{label:"Error",value:"hello@",status:"error"},{label:"Success",value:"hello@example.com",status:"success"}]}}},ue={class:"demo"};function de(s,t,a,f,n,r){const u=m("BaseInput");return l(),o("div",ue,[(l(!0),o(v,null,x(n.examples,e=>(l(),y(u,{key:e.label,modelValue:e.value,"onUpdate:modelValue":d=>e.value=d,label:e.label,disabled:e.disabled,readonly:e.readonly,status:e.status,"data-demo-state":e.state},null,8,["modelValue","onUpdate:modelValue","label","disabled","readonly","status","data-demo-state"]))),128))])}const ie=b(re,[["render",de],["__scopeId","data-v-2d5051b4"]]),pe=`<script>
import BaseInput from '../../components/ui/BaseInput.vue'

export default {
  components: { BaseInput },
  data() {
    return {
      examples: [
        { label: 'Default', value: '' },
        { label: 'Focus', value: '', state: 'focus' },
        { label: 'Disabled', value: '비활성화', disabled: true },
        { label: 'Readonly', value: '읽기 전용', readonly: true },
        { label: 'Error', value: 'hello@', status: 'error' },
        { label: 'Success', value: 'hello@example.com', status: 'success' },
      ],
    }
  },
}
<\/script>

<template>
  <div class="demo">
    <BaseInput v-for="item in examples" :key="item.label" v-model="item.value" :label="item.label"
      :disabled="item.disabled" :readonly="item.readonly" :status="item.status" :data-demo-state="item.state" />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  gap: 16px;
  align-items: end;
}
</style>
`,me={components:{BaseInput:_},data(){return{examples:[{type:"text",label:"Text",value:""},{type:"password",label:"Password",value:""},{type:"number",label:"Number",value:""},{type:"email",label:"Email",value:""},{type:"search",label:"Search",value:""}]}}},ce={class:"demo"};function be(s,t,a,f,n,r){const u=m("BaseInput");return l(),o("div",ce,[(l(!0),o(v,null,x(n.examples,e=>(l(),y(u,{key:e.type,modelValue:e.value,"onUpdate:modelValue":d=>e.value=d,type:e.type,label:e.label,placeholder:e.label},null,8,["modelValue","onUpdate:modelValue","type","label","placeholder"]))),128))])}const fe=b(me,[["render",be],["__scopeId","data-v-ad2c7c10"]]),ye=`<script>
import BaseInput from '../../components/ui/BaseInput.vue'

export default {
  components: { BaseInput },
  data() {
    return {
      examples: [
        { type: 'text', label: 'Text', value: '' },
        { type: 'password', label: 'Password', value: '' },
        { type: 'number', label: 'Number', value: '' },
        { type: 'email', label: 'Email', value: '' },
        { type: 'search', label: 'Search', value: '' },
      ],
    }
  },
}
<\/script>

<template>
  <div class="demo">
    <BaseInput v-for="item in examples" :key="item.type" v-model="item.value"
      :type="item.type" :label="item.label" :placeholder="item.label" />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  gap: 16px;
  align-items: end;
}
</style>
`,ve={components:{BaseInput:_,AtSign:D,Search:P},data(){return{keyword:"Vue",password:"vue-demo",username:"",email:"hello@"}},computed:{error(){return this.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)?"올바른 이메일 주소를 입력하세요.":""}}},_e={class:"demo"};function ge(s,t,a,f,n,r){const u=m("Search"),e=m("BaseInput"),d=m("AtSign");return l(),o("div",_e,[c(e,{modelValue:n.keyword,"onUpdate:modelValue":t[0]||(t[0]=p=>n.keyword=p),label:"키워드",clearable:""},{prefix:k(()=>[c(u,{size:16,"aria-hidden":"true"})]),_:1},8,["modelValue"]),c(e,{modelValue:n.password,"onUpdate:modelValue":t[1]||(t[1]=p=>n.password=p),label:"비밀번호",type:"password","password-toggle":""},null,8,["modelValue"]),c(e,{modelValue:n.username,"onUpdate:modelValue":t[2]||(t[2]=p=>n.username=p),label:"사용자 이름",required:"",maxlength:20,"show-count":"","helper-text":"최대 20자까지 입력할 수 있습니다."},null,8,["modelValue"]),c(e,{modelValue:n.email,"onUpdate:modelValue":t[3]||(t[3]=p=>n.email=p),label:"이메일",type:"email","error-message":r.error},{suffix:k(()=>[c(d,{size:16,"aria-hidden":"true"})]),_:1},8,["modelValue","error-message"])])}const he=b(ve,[["render",ge],["__scopeId","data-v-f4e6d70e"]]),xe=`<script>
import BaseInput from '../../components/ui/BaseInput.vue'
import { AtSign, Search } from '@lucide/vue'

export default {
  components: { BaseInput, AtSign, Search },
  data() {
    return { keyword: 'Vue', password: 'vue-demo', username: '', email: 'hello@' }
  },
  computed: {
    error() {
      return this.email && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(this.email)
        ? '올바른 이메일 주소를 입력하세요.' : ''
    },
  },
}
<\/script>

<template>
  <div class="demo">
    <BaseInput v-model="keyword" label="키워드" clearable>
      <template #prefix><Search :size="16" aria-hidden="true" /></template>
    </BaseInput>
    <BaseInput v-model="password" label="비밀번호" type="password" password-toggle />
    <BaseInput v-model="username" label="사용자 이름" required :maxlength="20" show-count
      helper-text="최대 20자까지 입력할 수 있습니다." />
    <BaseInput v-model="email" label="이메일" type="email" :error-message="error">
      <template #suffix><AtSign :size="16" aria-hidden="true" /></template>
    </BaseInput>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  gap: 16px;
  align-items: end;
}
</style>
`,Ie={title:"Input",description:"텍스트, 이메일, 숫자 등 한 줄 값을 입력하고 편집할 때 사용합니다.",examples:[{title:"Basic Input",description:"빈 입력란, 플레이스홀더, 초기값을 가진 입력란을 비교합니다.",component:ee,source:ae},{title:"Input Size",description:"폼의 밀도에 따라 입력란의 높이를 조정합니다.",component:se,source:oe},{title:"Input State",description:"포커스, 비활성화, 읽기 전용과 유효성 표시 상태를 확인합니다.",component:ie,source:pe},{title:"Input Type",description:"입력 목적에 맞는 HTML 입력 타입을 사용합니다.",component:fe,source:ye},{title:"Additional Features",description:"입력 지우기, 비밀번호 표시, 글자 수, 안내 문구와 오류 메시지를 직접 확인합니다.",component:he,source:xe}],props:[["modelValue","현재 입력값","string | number","''"],["type","네이티브 입력 유형","string","'text'"],["size","입력란 크기","'small' | 'medium' | 'large'","'medium'"],["placeholder","빈 상태에서 표시하는 힌트","string","''"],["disabled","입력 및 포커스 비활성화","boolean","false"],["readonly","값 변경 방지","boolean","false"],["clearable","입력 지우기 버튼 활성화","boolean","false"],["maxlength","문자 입력 길이 제한","number","undefined"],["status","유효성 표시 상태","'default' | 'error' | 'success'","'default'"],["label","입력란에 연결되는 라벨","string","''"],["required","네이티브 필수 입력 지정","boolean","false"],["helperText","입력 안내 문구","string","''"],["errorMessage","오류 문구. 안내 문구보다 우선 표시됩니다.","string","''"],["showCount","글자 수 표시","boolean","false"],["passwordToggle","비밀번호 표시 전환 버튼 활성화","boolean","false"]],events:[["update:modelValue","입력하거나 지우면 바인딩 값 갱신","string"],["input","입력값을 편집했을 때","InputEvent"],["change","네이티브 값 변경이 확정됐을 때","Event"],["focus","입력란에 포커스가 들어왔을 때","FocusEvent"],["blur","입력란에서 포커스가 벗어났을 때","FocusEvent"],["clear","지우기 버튼을 눌렀을 때","—"]],slots:[["prefix","입력란 앞에 표시할 내용","—"],["suffix","입력란 뒤에 표시할 내용","—"]],notes:["라벨은 입력 목적을 설명하고 플레이스홀더는 입력 형식이나 예시를 보여주는 데 사용하세요.","입력 이벤트의 값은 문자열로 전달됩니다. 숫자로 저장하는 폼에서는 빈 값과 숫자 변환을 별도로 처리하세요.","maxlength는 HTML에서 길이 제한을 지원하는 입력 유형에 적용됩니다."]},Be={components:{ComponentGuide:z},computed:{guide:()=>Ie}};function Ve(s,t,a,f,n,r){const u=m("ComponentGuide");return l(),y(u,{guide:r.guide},null,8,["guide"])}const we=b(Be,[["render",Ve]]);export{we as default};
