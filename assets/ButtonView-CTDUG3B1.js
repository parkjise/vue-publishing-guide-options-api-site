import{C as z}from"./ComponentGuide-BmKltUfY.js";import{c as v,_ as p,a as u,b as y,r as b,n as S,d as c,o as s,F as h,e as x,t as f,f as $,w as o,g as l,h as r,i as w}from"./index-BsuEei8g.js";const C={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]},L=v(C);const I={name:"loader-circle",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],aliases:["loader-2"]},D=v(I);const R={name:"plus",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]},A=v(R);const G={name:"settings",size:24,node:[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]},P=v(G),M={components:{LoaderCircle:D},props:{variant:{type:String,default:"default"},size:{type:String,default:"medium"},disabled:Boolean,loading:Boolean,block:Boolean,type:{type:String,default:"button"}},emits:["click"]},T=["type","disabled","aria-busy"];function V(d,e,i,B,n,m){const t=c("LoaderCircle");return s(),u("button",{class:S(["base-button",[`base-button--${i.variant}`,`base-button--${i.size}`,{"base-button--block":i.block,"base-button--icon":!d.$slots.default}]]),type:i.type,disabled:i.disabled||i.loading,"aria-busy":i.loading||void 0,onClick:e[0]||(e[0]=a=>d.$emit("click",a))},[i.loading?(s(),y(t,{key:0,class:"base-button__spinner",size:16,"aria-hidden":"true"})):b(d.$slots,"prefix",{},void 0,!0,1),b(d.$slots,"default",{},void 0),b(d.$slots,"suffix",{},void 0)],10,T)}const g=p(M,[["render",V],["__scopeId","data-v-eed6e803"]]),F={components:{BaseButton:g},data(){return{variants:[["primary","Primary"],["secondary","Secondary"],["default","Default"],["outline","Outline"],["ghost","Ghost"],["text","Text"],["danger","Danger"]],selected:""}}},N={class:"demo"},E={key:0,class:"demo__result","aria-live":"polite"};function H(d,e,i,B,n,m){const t=c("BaseButton");return s(),u("div",N,[(s(!0),u(h,null,x(n.variants,([a,_])=>(s(),y(t,{key:a,variant:a,onClick:k=>n.selected=_},{default:o(()=>[l(f(_),1)]),_:2},1032,["variant","onClick"]))),128)),n.selected?(s(),u("output",E,f(n.selected)+" 버튼을 클릭했습니다.",1)):$("",!0)])}const O=p(F,[["render",H],["__scopeId","data-v-f51eb645"]]),U=`<script>
import BaseButton from '../../components/ui/BaseButton.vue'

export default {
  components: { BaseButton },
  data() {
    return {
      variants: [
        ['primary', 'Primary'], ['secondary', 'Secondary'], ['default', 'Default'],
        ['outline', 'Outline'], ['ghost', 'Ghost'], ['text', 'Text'], ['danger', 'Danger'],
      ],
      selected: '',
    }
  },
}
<\/script>

<template>
  <div class="demo">
    <BaseButton v-for="[variant, label] in variants" :key="variant" :variant="variant" @click="selected = label">
      {{ label }}
    </BaseButton>
    <output v-if="selected" class="demo__result" aria-live="polite">{{ selected }} 버튼을 클릭했습니다.</output>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.demo__result {
  flex-basis: 100%;
  color: #595959;
}
</style>
`,q={components:{BaseButton:g}},j={class:"demo"};function J(d,e,i,B,n,m){const t=c("BaseButton");return s(),u("div",j,[(s(),u(h,null,x(["small","medium","large"],a=>r(t,{key:a,size:a,variant:"primary"},{default:o(()=>[l(f(a),1)]),_:2},1032,["size"])),64))])}const K=p(q,[["render",J],["__scopeId","data-v-239a6208"]]),Q=`<script>
import BaseButton from '../../components/ui/BaseButton.vue'

export default {
  components: { BaseButton },
}
<\/script>

<template>
  <div class="demo">
    <BaseButton v-for="size in ['small', 'medium', 'large']" :key="size" :size="size" variant="primary">
      {{ size }}
    </BaseButton>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.demo {
  text-transform: capitalize;
}

.demo :deep(button) {
  text-transform: inherit;
}
</style>
`,W={components:{BaseButton:g},data(){return{loading:!1,message:"",timer:null}},beforeUnmount(){clearTimeout(this.timer)},methods:{load(){this.loading=!0,this.message="처리 중입니다.",this.timer=setTimeout(()=>{this.loading=!1,this.message="처리가 완료되었습니다."},1600)}}},X={class:"demo"},Y={key:0,class:"demo__result",role:"status"};function Z(d,e,i,B,n,m){const t=c("BaseButton");return s(),u("div",X,[r(t,{variant:"primary"},{default:o(()=>[...e[0]||(e[0]=[l("Default",-1)])]),_:1}),r(t,{variant:"primary","data-demo-state":"hover"},{default:o(()=>[...e[1]||(e[1]=[l("Hover",-1)])]),_:1}),r(t,{variant:"primary","data-demo-state":"active"},{default:o(()=>[...e[2]||(e[2]=[l("Active",-1)])]),_:1}),r(t,{variant:"primary","data-demo-state":"focus"},{default:o(()=>[...e[3]||(e[3]=[l("Focus",-1)])]),_:1}),r(t,{disabled:""},{default:o(()=>[...e[4]||(e[4]=[l("Disabled",-1)])]),_:1}),r(t,{variant:"outline",loading:n.loading,onClick:m.load},{default:o(()=>[l(f(n.loading?"Loading…":"Loading 실행"),1)]),_:1},8,["loading","onClick"]),n.message?(s(),u("p",Y,f(n.message),1)):$("",!0)])}const ee=p(W,[["render",Z],["__scopeId","data-v-fbefd4b2"]]),te=`<script>
import BaseButton from '../../components/ui/BaseButton.vue'

export default {
  components: { BaseButton },
  data() {
    return { loading: false, message: '', timer: null }
  },
  beforeUnmount() {
    clearTimeout(this.timer)
  },
  methods: {
    load() {
      this.loading = true
      this.message = '처리 중입니다.'
      this.timer = setTimeout(() => {
        this.loading = false
        this.message = '처리가 완료되었습니다.'
      }, 1600)
    },
  },
}
<\/script>

<template>
  <div class="demo">
    <BaseButton variant="primary">Default</BaseButton>
    <BaseButton variant="primary" data-demo-state="hover">Hover</BaseButton>
    <BaseButton variant="primary" data-demo-state="active">Active</BaseButton>
    <BaseButton variant="primary" data-demo-state="focus">Focus</BaseButton>
    <BaseButton disabled>Disabled</BaseButton>
    <BaseButton variant="outline" :loading="loading" @click="load">{{ loading ? 'Loading…' : 'Loading 실행' }}</BaseButton>
    <p v-if="message" class="demo__result" role="status">{{ message }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.demo__result {
  flex-basis: 100%;
  color: #595959;
}
</style>
`,ne={components:{BaseButton:g,ArrowRight:L,Plus:A,Settings:P}},ae={class:"demo"};function oe(d,e,i,B,n,m){const t=c("Plus"),a=c("BaseButton"),_=c("ArrowRight"),k=c("Settings");return s(),u("div",ae,[r(a,{variant:"primary"},{prefix:o(()=>[r(t,{size:16,"aria-hidden":"true"})]),default:o(()=>[e[0]||(e[0]=l("Left Icon",-1))]),_:1}),r(a,{variant:"outline"},{suffix:o(()=>[r(_,{size:16,"aria-hidden":"true"})]),default:o(()=>[e[1]||(e[1]=l("Right Icon",-1))]),_:1}),r(a,{"aria-label":"설정"},{prefix:o(()=>[r(k,{size:16,"aria-hidden":"true"})]),_:1})])}const se=p(ne,[["render",oe],["__scopeId","data-v-e4ac766b"]]),ie=`<script>
import BaseButton from '../../components/ui/BaseButton.vue'
import { ArrowRight, Plus, Settings } from '@lucide/vue'

export default {
  components: { BaseButton, ArrowRight, Plus, Settings },
}
<\/script>

<template>
  <div class="demo">
    <BaseButton variant="primary"><template #prefix><Plus :size="16" aria-hidden="true" /></template>Left Icon</BaseButton>
    <BaseButton variant="outline">Right Icon<template #suffix><ArrowRight :size="16" aria-hidden="true" /></template></BaseButton>
    <BaseButton aria-label="설정"><template #prefix><Settings :size="16" aria-hidden="true" /></template></BaseButton>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
</style>
`,re={components:{BaseButton:g},data(){return{alignment:"Left",alignments:["Left","Center","Right"]}}},le={class:"demo"},de={class:"demo__group",role:"group","aria-label":"정렬"};function ue(d,e,i,B,n,m){const t=c("BaseButton");return s(),u("div",le,[w("div",de,[(s(!0),u(h,null,x(n.alignments,a=>(s(),y(t,{key:a,variant:n.alignment===a?"primary":"default","aria-pressed":n.alignment===a,onClick:_=>n.alignment=a},{default:o(()=>[l(f(a),1)]),_:2},1032,["variant","aria-pressed","onClick"]))),128))]),r(t,{variant:"secondary",block:""},{default:o(()=>[...e[0]||(e[0]=[l("Block Button",-1)])]),_:1})])}const ce=p(re,[["render",ue],["__scopeId","data-v-e3521f0f"]]),me=`<script>
import BaseButton from '../../components/ui/BaseButton.vue'

export default {
  components: { BaseButton },
  data() {
    return {
      alignment: 'Left',
      alignments: ['Left', 'Center', 'Right'],
    }
  },
}
<\/script>

<template>
  <div class="demo">
    <div class="demo__group" role="group" aria-label="정렬">
      <BaseButton v-for="item in alignments" :key="item"
        :variant="alignment === item ? 'primary' : 'default'" :aria-pressed="alignment === item"
        @click="alignment = item">{{ item }}</BaseButton>
    </div>
    <BaseButton variant="secondary" block>Block Button</BaseButton>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: 16px;
  max-width: 420px;
}

.demo__group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
`,pe={title:"Button",description:"클릭, 저장, 제출처럼 사용자가 실행할 수 있는 동작을 제공하는 컴포넌트입니다.",examples:[{title:"Basic Button",description:"작업의 중요도와 목적에 따라 버튼의 스타일을 선택합니다.",component:O,source:U},{title:"Button Size",description:"화면의 밀도에 맞춰 Small, Medium, Large 크기를 사용합니다.",component:K,source:Q},{title:"Button State",description:"상태별 스타일을 비교하고 Loading 버튼을 눌러 비동기 처리 상태를 확인합니다.",component:ee,source:te},{title:"Icon Button",description:"아이콘을 텍스트 앞뒤에 배치하거나 아이콘만으로 동작을 표시합니다.",component:se,source:ie},{title:"Button Group",description:"간격을 둔 가로 버튼 그룹과 컨테이너 너비를 채우는 버튼을 구성합니다.",component:ce,source:me}],props:[["variant","버튼의 시각적 스타일","'primary' | 'secondary' | 'default' | 'outline' | 'ghost' | 'text' | 'danger'","'default'"],["size","버튼 크기","'small' | 'medium' | 'large'","'medium'"],["disabled","클릭과 키보드 입력 비활성화","boolean","false"],["loading","로딩 아이콘 표시 및 실행 중 입력 차단","boolean","false"],["block","컨테이너 너비를 채움","boolean","false"],["type","네이티브 버튼의 유형","'button' | 'submit' | 'reset'","'button'"]],events:[["click","활성화된 버튼을 눌렀을 때","MouseEvent"]],slots:[["default","버튼 라벨","—"],["prefix","라벨 앞에 표시할 내용. 로딩 시 스피너로 대체됩니다.","—"],["suffix","라벨 뒤에 표시할 내용","—"]],notes:["아이콘만 사용하는 버튼에는 aria-label로 동작의 이름을 지정하세요.","폼을 제출하는 동작에는 type=submit을 지정하세요. 비동기 작업 중에는 loading을 사용해 중복 실행을 방지하세요."]},Be={components:{ComponentGuide:z},computed:{guide:()=>pe}};function fe(d,e,i,B,n,m){const t=c("ComponentGuide");return s(),y(t,{guide:m.guide},null,8,["guide"])}const ve=p(Be,[["render",fe]]);export{ve as default};
