import{c as w,C as k}from"./ComponentGuide-BoXJp-1F.js";import{_ as b,X as z,c as o,f as x,t as g,e as i,h as B,r as V,m as C,g as c,a as v,i as E,n as I,F as y,b as m,o as n,d as h,w as S}from"./index-CVxkevkB.js";import{E as T,a as U,S as F,A as M}from"./search-DGFVPrgl.js";const A={components:{Eye:U,EyeOff:T,X:z},inheritAttrs:!1,props:{modelValue:{type:[String,Number],default:""},type:{type:String,default:"text"},size:{type:String,default:"medium"},placeholder:{type:String,default:""},disabled:Boolean,readonly:Boolean,clearable:Boolean,maxlength:{type:Number,default:void 0},status:{type:String,default:"default"},label:{type:String,default:""},required:Boolean,helperText:{type:String,default:""},errorMessage:{type:String,default:""},showCount:Boolean,passwordToggle:Boolean},emits:["update:modelValue","input","change","focus","blur","clear"],data(){return{uid:w("input"),visible:!1}},computed:{value(){return String(this.modelValue??"")},message(){return this.errorMessage||this.helperText}},methods:{clear(){this.$emit("update:modelValue",""),this.$emit("clear"),this.$refs.control?.focus()},update(s){this.$emit("update:modelValue",s.target.value),this.$emit("input",s)}}},q=["for"],D={key:0,"aria-hidden":"true"},N={key:0,class:"base-input__icon"},P=["id","type","value","placeholder","disabled","readonly","required","maxlength","aria-invalid","aria-describedby"],G=["disabled","aria-label"],L={key:3,class:"base-input__icon"},X={key:1,class:"base-input__meta"},H=["id"],O={key:1,class:"base-input__count"};function R(s,t,a,f,l,r){const u=m("X");return n(),o("div",{class:I(["base-input",`base-input--${a.size}`])},[a.label?(n(),o("label",{key:0,class:"base-input__label",for:s.$attrs.id??l.uid},[x(g(a.label)+" ",1),a.required?(n(),o("span",D,"*")):i("",!0)],8,q)):i("",!0),B("div",{class:I(["base-input__field",{"base-input__field--error":a.status==="error"||a.errorMessage,"base-input__field--success":a.status==="success","base-input__field--disabled":a.disabled,"base-input__field--readonly":a.readonly,"base-input__field--focused":s.$attrs["data-demo-state"]==="focus"}])},[s.$slots.prefix?(n(),o("span",N,[V(s.$slots,"prefix",{},void 0)])):i("",!0),B("input",C(s.$attrs,{id:s.$attrs.id??l.uid,ref:"control",class:"base-input__control",type:a.type==="password"&&l.visible?"text":a.type,value:r.value,placeholder:a.placeholder,disabled:a.disabled,readonly:a.readonly,required:a.required,maxlength:a.maxlength,"aria-invalid":a.status==="error"||!!a.errorMessage||void 0,"aria-describedby":[s.$attrs["aria-describedby"],r.message&&l.uid+"-message"].filter(Boolean).join(" ")||void 0,onInput:t[0]||(t[0]=(...e)=>r.update&&r.update(...e)),onChange:t[1]||(t[1]=e=>s.$emit("change",e)),onFocus:t[2]||(t[2]=e=>s.$emit("focus",e)),onBlur:t[3]||(t[3]=e=>s.$emit("blur",e))}),null,16,P),a.clearable&&r.value&&!a.disabled&&!a.readonly?(n(),o("button",{key:1,class:"base-input__action",type:"button","aria-label":"입력 지우기",onClick:t[4]||(t[4]=(...e)=>r.clear&&r.clear(...e))},[c(u,{size:15,"aria-hidden":"true"})])):i("",!0),a.type==="password"&&a.passwordToggle?(n(),o("button",{key:2,class:"base-input__action",type:"button",disabled:a.disabled,"aria-label":l.visible?"비밀번호 숨기기":"비밀번호 보기",onClick:t[5]||(t[5]=e=>l.visible=!l.visible)},[(n(),v(E(l.visible?"EyeOff":"Eye"),{size:16,"aria-hidden":"true"}))],8,G)):i("",!0),s.$slots.suffix?(n(),o("span",L,[V(s.$slots,"suffix",{},void 0)])):i("",!0)],2),r.message||a.showCount?(n(),o("div",X,[r.message?(n(),o("p",{key:0,id:l.uid+"-message",class:I({"base-input__error":a.errorMessage})},g(r.message),11,H)):i("",!0),a.showCount?(n(),o("span",O,[x(g(r.value.length),1),a.maxlength!=null?(n(),o(y,{key:0},[x(" / "+g(a.maxlength),1)],64)):i("",!0)])):i("",!0)])):i("",!0)],2)}const _=b(A,[["render",R],["__scopeId","data-v-9e022c88"]]),$={components:{BaseInput:_},data(){return{examples:[{label:"Default",value:""},{label:"Placeholder",value:"",placeholder:"이름을 입력하세요"},{label:"Value",value:"Publishing Guide"}]}}},j={class:"demo"};function J(s,t,a,f,l,r){const u=m("BaseInput");return n(),o("div",j,[(n(!0),o(y,null,h(l.examples,e=>(n(),v(u,{key:e.label,modelValue:e.value,"onUpdate:modelValue":d=>e.value=d,label:e.label,placeholder:e.placeholder},null,8,["modelValue","onUpdate:modelValue","label","placeholder"]))),128))])}const K=b($,[["render",J],["__scopeId","data-v-d76eae29"]]),Q=`<script>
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
`,W={components:{BaseInput:_},data(){return{values:{small:"",medium:"",large:""}}}},Y={class:"demo"};function Z(s,t,a,f,l,r){const u=m("BaseInput");return n(),o("div",Y,[(n(),o(y,null,h({small:"Small",medium:"Medium",large:"Large"},(e,d)=>c(u,{key:d,modelValue:l.values[d],"onUpdate:modelValue":p=>l.values[d]=p,size:d,label:e,placeholder:e},null,8,["modelValue","onUpdate:modelValue","size","label","placeholder"])),64))])}const ee=b(W,[["render",Z],["__scopeId","data-v-30bb9a4d"]]),ae=`<script>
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
`,le={components:{BaseInput:_},data(){return{examples:[{label:"Default",value:""},{label:"Focus",value:"",state:"focus"},{label:"Disabled",value:"비활성화",disabled:!0},{label:"Readonly",value:"읽기 전용",readonly:!0},{label:"Error",value:"hello@",status:"error"},{label:"Success",value:"hello@example.com",status:"success"}]}}},te={class:"demo"};function ne(s,t,a,f,l,r){const u=m("BaseInput");return n(),o("div",te,[(n(!0),o(y,null,h(l.examples,e=>(n(),v(u,{key:e.label,modelValue:e.value,"onUpdate:modelValue":d=>e.value=d,label:e.label,disabled:e.disabled,readonly:e.readonly,status:e.status,"data-demo-state":e.state},null,8,["modelValue","onUpdate:modelValue","label","disabled","readonly","status","data-demo-state"]))),128))])}const se=b(le,[["render",ne],["__scopeId","data-v-2d5051b4"]]),oe=`<script>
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
`,re={components:{BaseInput:_},data(){return{examples:[{type:"text",label:"Text",value:""},{type:"password",label:"Password",value:""},{type:"number",label:"Number",value:""},{type:"email",label:"Email",value:""},{type:"search",label:"Search",value:""}]}}},ue={class:"demo"};function de(s,t,a,f,l,r){const u=m("BaseInput");return n(),o("div",ue,[(n(!0),o(y,null,h(l.examples,e=>(n(),v(u,{key:e.type,modelValue:e.value,"onUpdate:modelValue":d=>e.value=d,type:e.type,label:e.label,placeholder:e.label},null,8,["modelValue","onUpdate:modelValue","type","label","placeholder"]))),128))])}const ie=b(re,[["render",de],["__scopeId","data-v-ad2c7c10"]]),pe=`<script>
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
`,me={components:{BaseInput:_,AtSign:M,Search:F},data(){return{keyword:"Vue",password:"vue-demo",username:"",email:"hello@"}},computed:{error(){return this.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)?"올바른 이메일 주소를 입력하세요.":""}}},ce={class:"demo"};function be(s,t,a,f,l,r){const u=m("Search"),e=m("BaseInput"),d=m("AtSign");return n(),o("div",ce,[c(e,{modelValue:l.keyword,"onUpdate:modelValue":t[0]||(t[0]=p=>l.keyword=p),label:"키워드",clearable:""},{prefix:S(()=>[c(u,{size:16,"aria-hidden":"true"})]),_:1},8,["modelValue"]),c(e,{modelValue:l.password,"onUpdate:modelValue":t[1]||(t[1]=p=>l.password=p),label:"비밀번호",type:"password","password-toggle":""},null,8,["modelValue"]),c(e,{modelValue:l.username,"onUpdate:modelValue":t[2]||(t[2]=p=>l.username=p),label:"사용자 이름",required:"",maxlength:20,"show-count":"","helper-text":"최대 20자까지 입력할 수 있습니다."},null,8,["modelValue"]),c(e,{modelValue:l.email,"onUpdate:modelValue":t[3]||(t[3]=p=>l.email=p),label:"이메일",type:"email","error-message":r.error},{suffix:S(()=>[c(d,{size:16,"aria-hidden":"true"})]),_:1},8,["modelValue","error-message"])])}const fe=b(me,[["render",be],["__scopeId","data-v-f4e6d70e"]]),ve=`<script>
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
`,ye={title:"Input",description:"텍스트, 이메일, 숫자 등 한 줄 값을 입력하고 편집할 때 사용합니다.",examples:[{title:"Basic Input",description:"빈 입력란, 플레이스홀더, 초기값을 가진 입력란을 비교합니다.",component:K,source:Q},{title:"Input Size",description:"폼의 밀도에 따라 입력란의 높이를 조정합니다.",component:ee,source:ae},{title:"Input State",description:"포커스, 비활성화, 읽기 전용과 유효성 표시 상태를 확인합니다.",component:se,source:oe},{title:"Input Type",description:"입력 목적에 맞는 HTML 입력 타입을 사용합니다.",component:ie,source:pe},{title:"Additional Features",description:"입력 지우기, 비밀번호 표시, 글자 수, 안내 문구와 오류 메시지를 직접 확인합니다.",component:fe,source:ve}],props:[["modelValue","현재 입력값","string | number","''"],["type","네이티브 입력 유형","string","'text'"],["size","입력란 크기","'small' | 'medium' | 'large'","'medium'"],["placeholder","빈 상태에서 표시하는 힌트","string","''"],["disabled","입력 및 포커스 비활성화","boolean","false"],["readonly","값 변경 방지","boolean","false"],["clearable","입력 지우기 버튼 활성화","boolean","false"],["maxlength","문자 입력 길이 제한","number","undefined"],["status","유효성 표시 상태","'default' | 'error' | 'success'","'default'"],["label","입력란에 연결되는 라벨","string","''"],["required","네이티브 필수 입력 지정","boolean","false"],["helperText","입력 안내 문구","string","''"],["errorMessage","오류 문구. 안내 문구보다 우선 표시됩니다.","string","''"],["showCount","글자 수 표시","boolean","false"],["passwordToggle","비밀번호 표시 전환 버튼 활성화","boolean","false"]],events:[["update:modelValue","입력하거나 지우면 바인딩 값 갱신","string"],["input","입력값을 편집했을 때","InputEvent"],["change","네이티브 값 변경이 확정됐을 때","Event"],["focus","입력란에 포커스가 들어왔을 때","FocusEvent"],["blur","입력란에서 포커스가 벗어났을 때","FocusEvent"],["clear","지우기 버튼을 눌렀을 때","—"]],slots:[["prefix","입력란 앞에 표시할 내용","—"],["suffix","입력란 뒤에 표시할 내용","—"]],notes:["라벨은 입력 목적을 설명하고 플레이스홀더는 입력 형식이나 예시를 보여주는 데 사용하세요.","입력 이벤트의 값은 문자열로 전달됩니다. 숫자로 저장하는 폼에서는 빈 값과 숫자 변환을 별도로 처리하세요.","maxlength는 HTML에서 길이 제한을 지원하는 입력 유형에 적용됩니다."]},_e={components:{ComponentGuide:k},computed:{guide:()=>ye}};function ge(s,t,a,f,l,r){const u=m("ComponentGuide");return n(),v(u,{guide:r.guide},null,8,["guide"])}const Be=b(_e,[["render",ge]]);export{Be as default};
