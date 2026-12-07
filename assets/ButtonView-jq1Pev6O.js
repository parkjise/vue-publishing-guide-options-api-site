import{C as k}from"./ComponentGuide-BoXJp-1F.js";import{_ as p,c as d,a as v,r as y,n as S,b as c,o as s,F as b,d as x,t as f,e as $,w as o,f as l,g as r,h as w}from"./index-CVxkevkB.js";import{L as z,S as C,P as L,A as I}from"./settings-C-KcbTRs.js";const R={components:{LoaderCircle:z},props:{variant:{type:String,default:"default"},size:{type:String,default:"medium"},disabled:Boolean,loading:Boolean,block:Boolean,type:{type:String,default:"button"}},emits:["click"]},A=["type","disabled","aria-busy"];function D(u,t,i,B,n,m){const e=c("LoaderCircle");return s(),d("button",{class:S(["base-button",[`base-button--${i.variant}`,`base-button--${i.size}`,{"base-button--block":i.block,"base-button--icon":!u.$slots.default}]]),type:i.type,disabled:i.disabled||i.loading,"aria-busy":i.loading||void 0,onClick:t[0]||(t[0]=a=>u.$emit("click",a))},[i.loading?(s(),v(e,{key:0,class:"base-button__spinner",size:16,"aria-hidden":"true"})):y(u.$slots,"prefix",{},void 0,!0,1),y(u.$slots,"default",{},void 0),y(u.$slots,"suffix",{},void 0)],10,A)}const g=p(R,[["render",D],["__scopeId","data-v-eed6e803"]]),P={components:{BaseButton:g},data(){return{variants:[["primary","Primary"],["secondary","Secondary"],["default","Default"],["outline","Outline"],["ghost","Ghost"],["text","Text"],["danger","Danger"]],selected:""}}},G={class:"demo"},T={key:0,class:"demo__result","aria-live":"polite"};function V(u,t,i,B,n,m){const e=c("BaseButton");return s(),d("div",G,[(s(!0),d(b,null,x(n.variants,([a,_])=>(s(),v(e,{key:a,variant:a,onClick:h=>n.selected=_},{default:o(()=>[l(f(_),1)]),_:2},1032,["variant","onClick"]))),128)),n.selected?(s(),d("output",T,f(n.selected)+" 버튼을 클릭했습니다.",1)):$("",!0)])}const F=p(P,[["render",V],["__scopeId","data-v-f51eb645"]]),N=`<script>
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
`,E={components:{BaseButton:g}},H={class:"demo"};function M(u,t,i,B,n,m){const e=c("BaseButton");return s(),d("div",H,[(s(),d(b,null,x(["small","medium","large"],a=>r(e,{key:a,size:a,variant:"primary"},{default:o(()=>[l(f(a),1)]),_:2},1032,["size"])),64))])}const O=p(E,[["render",M],["__scopeId","data-v-239a6208"]]),U=`<script>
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
`,j={components:{BaseButton:g},data(){return{loading:!1,message:"",timer:null}},beforeUnmount(){clearTimeout(this.timer)},methods:{load(){this.loading=!0,this.message="처리 중입니다.",this.timer=setTimeout(()=>{this.loading=!1,this.message="처리가 완료되었습니다."},1600)}}},q={class:"demo"},J={key:0,class:"demo__result",role:"status"};function K(u,t,i,B,n,m){const e=c("BaseButton");return s(),d("div",q,[r(e,{variant:"primary"},{default:o(()=>[...t[0]||(t[0]=[l("Default",-1)])]),_:1}),r(e,{variant:"primary","data-demo-state":"hover"},{default:o(()=>[...t[1]||(t[1]=[l("Hover",-1)])]),_:1}),r(e,{variant:"primary","data-demo-state":"active"},{default:o(()=>[...t[2]||(t[2]=[l("Active",-1)])]),_:1}),r(e,{variant:"primary","data-demo-state":"focus"},{default:o(()=>[...t[3]||(t[3]=[l("Focus",-1)])]),_:1}),r(e,{disabled:""},{default:o(()=>[...t[4]||(t[4]=[l("Disabled",-1)])]),_:1}),r(e,{variant:"outline",loading:n.loading,onClick:m.load},{default:o(()=>[l(f(n.loading?"Loading…":"Loading 실행"),1)]),_:1},8,["loading","onClick"]),n.message?(s(),d("p",J,f(n.message),1)):$("",!0)])}const Q=p(j,[["render",K],["__scopeId","data-v-fbefd4b2"]]),W=`<script>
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
`,X={components:{BaseButton:g,ArrowRight:I,Plus:L,Settings:C}},Y={class:"demo"};function Z(u,t,i,B,n,m){const e=c("Plus"),a=c("BaseButton"),_=c("ArrowRight"),h=c("Settings");return s(),d("div",Y,[r(a,{variant:"primary"},{prefix:o(()=>[r(e,{size:16,"aria-hidden":"true"})]),default:o(()=>[t[0]||(t[0]=l("Left Icon",-1))]),_:1}),r(a,{variant:"outline"},{suffix:o(()=>[r(_,{size:16,"aria-hidden":"true"})]),default:o(()=>[t[1]||(t[1]=l("Right Icon",-1))]),_:1}),r(a,{"aria-label":"설정"},{prefix:o(()=>[r(h,{size:16,"aria-hidden":"true"})]),_:1})])}const tt=p(X,[["render",Z],["__scopeId","data-v-e4ac766b"]]),et=`<script>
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
`,nt={components:{BaseButton:g},data(){return{alignment:"Left",alignments:["Left","Center","Right"]}}},at={class:"demo"},ot={class:"demo__group",role:"group","aria-label":"정렬"};function st(u,t,i,B,n,m){const e=c("BaseButton");return s(),d("div",at,[w("div",ot,[(s(!0),d(b,null,x(n.alignments,a=>(s(),v(e,{key:a,variant:n.alignment===a?"primary":"default","aria-pressed":n.alignment===a,onClick:_=>n.alignment=a},{default:o(()=>[l(f(a),1)]),_:2},1032,["variant","aria-pressed","onClick"]))),128))]),r(e,{variant:"secondary",block:""},{default:o(()=>[...t[0]||(t[0]=[l("Block Button",-1)])]),_:1})])}const it=p(nt,[["render",st],["__scopeId","data-v-e3521f0f"]]),rt=`<script>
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
`,lt={title:"Button",description:"클릭, 저장, 제출처럼 사용자가 실행할 수 있는 동작을 제공하는 컴포넌트입니다.",examples:[{title:"Basic Button",description:"작업의 중요도와 목적에 따라 버튼의 스타일을 선택합니다.",component:F,source:N},{title:"Button Size",description:"화면의 밀도에 맞춰 Small, Medium, Large 크기를 사용합니다.",component:O,source:U},{title:"Button State",description:"상태별 스타일을 비교하고 Loading 버튼을 눌러 비동기 처리 상태를 확인합니다.",component:Q,source:W},{title:"Icon Button",description:"아이콘을 텍스트 앞뒤에 배치하거나 아이콘만으로 동작을 표시합니다.",component:tt,source:et},{title:"Button Group",description:"간격을 둔 가로 버튼 그룹과 컨테이너 너비를 채우는 버튼을 구성합니다.",component:it,source:rt}],props:[["variant","버튼의 시각적 스타일","'primary' | 'secondary' | 'default' | 'outline' | 'ghost' | 'text' | 'danger'","'default'"],["size","버튼 크기","'small' | 'medium' | 'large'","'medium'"],["disabled","클릭과 키보드 입력 비활성화","boolean","false"],["loading","로딩 아이콘 표시 및 실행 중 입력 차단","boolean","false"],["block","컨테이너 너비를 채움","boolean","false"],["type","네이티브 버튼의 유형","'button' | 'submit' | 'reset'","'button'"]],events:[["click","활성화된 버튼을 눌렀을 때","MouseEvent"]],slots:[["default","버튼 라벨","—"],["prefix","라벨 앞에 표시할 내용. 로딩 시 스피너로 대체됩니다.","—"],["suffix","라벨 뒤에 표시할 내용","—"]],notes:["아이콘만 사용하는 버튼에는 aria-label로 동작의 이름을 지정하세요.","폼을 제출하는 동작에는 type=submit을 지정하세요. 비동기 작업 중에는 loading을 사용해 중복 실행을 방지하세요."]},ut={components:{ComponentGuide:k},computed:{guide:()=>lt}};function dt(u,t,i,B,n,m){const e=c("ComponentGuide");return s(),v(e,{guide:m.guide},null,8,["guide"])}const Bt=p(ut,[["render",dt]]);export{Bt as default};
