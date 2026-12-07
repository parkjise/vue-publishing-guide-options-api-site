import{b as B,c as y,C as S}from"./ComponentGuide-BoXJp-1F.js";import{_ as b,c as i,h as c,m as $,a as p,e as v,r as C,n as w,b as m,o as s,f,t as g,g as h,F as _,d as x,w as V}from"./index-CVxkevkB.js";import{M as U}from"./minus-u_Dit8il.js";const I={components:{Check:B,Minus:U},inheritAttrs:!1,props:{modelValue:{type:[Boolean,Array],default:!1},label:{type:String,default:""},value:{type:[String,Number],default:void 0},disabled:Boolean,indeterminate:Boolean,description:{type:String,default:""}},emits:["update:modelValue","change"],data(){return{uid:y("checkbox")}},computed:{checked(){return Array.isArray(this.modelValue)?this.modelValue.includes(this.value):this.modelValue}},methods:{change(o){const e=o.target.checked,l=Array.isArray(this.modelValue)?e?[...this.modelValue,this.value]:this.modelValue.filter(u=>u!==this.value):e;o.target.indeterminate=this.indeterminate,this.$emit("update:modelValue",l),this.$emit("change",l,o)}}},z=["data-demo-state"],A=["checked",".indeterminate","disabled","value","aria-labelledby","aria-describedby"],D={class:"base-checkbox__indicator","aria-hidden":"true"},F={key:0,class:"base-checkbox__text"},G=["id"],N=["id"];function H(o,e,l,u,t,d){const a=m("Minus"),n=m("Check");return s(),i("label",{class:w(["base-checkbox",{"base-checkbox--disabled":l.disabled}]),"data-demo-state":o.$attrs["data-demo-state"]},[c("input",$(o.$attrs,{class:"base-checkbox__control",type:"checkbox",checked:d.checked,".indeterminate":l.indeterminate,disabled:l.disabled,value:l.value,"aria-labelledby":o.$attrs["aria-labelledby"]??(!o.$attrs["aria-label"]&&(l.label||o.$slots.default)?t.uid+"-label":void 0),"aria-describedby":[o.$attrs["aria-describedby"],(l.description||o.$slots.description)&&t.uid+"-description"].filter(Boolean).join(" ")||void 0,onChange:e[0]||(e[0]=(...r)=>d.change&&d.change(...r))}),null,48,A),c("span",D,[l.indeterminate?(s(),p(a,{key:0,size:13,"stroke-width":3})):d.checked?(s(),p(n,{key:1,size:13,"stroke-width":3})):v("",!0)]),l.label||l.description||o.$slots.default||o.$slots.description?(s(),i("span",F,[c("span",{id:t.uid+"-label"},[C(o.$slots,"default",{},()=>[f(g(l.label),1)])],8,G),l.description||o.$slots.description?(s(),i("span",{key:0,id:t.uid+"-description",class:"base-checkbox__description"},[C(o.$slots,"description",{},()=>[f(g(l.description),1)])],8,N)):v("",!0)])):v("",!0)],10,z)}const k=b(I,[["render",H],["__scopeId","data-v-02ef5152"]]),M={components:{BaseCheckbox:k},data(){return{unchecked:!1,checked:!0,partial:!0,choice:!1}}},E={class:"demo"};function j(o,e,l,u,t,d){const a=m("BaseCheckbox");return s(),i("div",E,[h(a,{modelValue:t.unchecked,"onUpdate:modelValue":e[0]||(e[0]=n=>t.unchecked=n),label:"Unchecked"},null,8,["modelValue"]),h(a,{modelValue:t.checked,"onUpdate:modelValue":e[1]||(e[1]=n=>t.checked=n),label:"Checked"},null,8,["modelValue"]),h(a,{modelValue:t.choice,"onUpdate:modelValue":e[2]||(e[2]=n=>t.choice=n),indeterminate:t.partial,label:"Indeterminate",onChange:e[3]||(e[3]=n=>t.partial=!1)},null,8,["modelValue","indeterminate"])])}const L=b(M,[["render",j],["__scopeId","data-v-80941465"]]),P=`<script>
import BaseCheckbox from '../../components/ui/BaseCheckbox.vue'

export default {
  components: { BaseCheckbox },
  data() {
    return {
      unchecked: false,
      checked: true,
      partial: true,
      choice: false,
    }
  },
}
<\/script>

<template>
  <div class="demo">
    <BaseCheckbox v-model="unchecked" label="Unchecked" />
    <BaseCheckbox v-model="checked" label="Checked" />
    <BaseCheckbox v-model="choice" :indeterminate="partial" label="Indeterminate" @change="partial = false" />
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
`,T={components:{BaseCheckbox:k},data(){return{states:[{label:"Default",checked:!1},{label:"Hover",checked:!1,state:"hover"},{label:"Focus",checked:!1,state:"focus"},{label:"Disabled",checked:!1,disabled:!0},{label:"Disabled Checked",checked:!0,disabled:!0}]}}},q={class:"demo"};function J(o,e,l,u,t,d){const a=m("BaseCheckbox");return s(),i("div",q,[(s(!0),i(_,null,x(t.states,n=>(s(),p(a,{key:n.label,modelValue:n.checked,"onUpdate:modelValue":r=>n.checked=r,label:n.label,disabled:n.disabled,"data-demo-state":n.state},null,8,["modelValue","onUpdate:modelValue","label","disabled","data-demo-state"]))),128))])}const K=b(T,[["render",J],["__scopeId","data-v-52b6f21f"]]),O=`<script>
import BaseCheckbox from '../../components/ui/BaseCheckbox.vue'

export default {
  components: { BaseCheckbox },
  data() {
    return {
      states: [
        { label: 'Default', checked: false },
        { label: 'Hover', checked: false, state: 'hover' },
        { label: 'Focus', checked: false, state: 'focus' },
        { label: 'Disabled', checked: false, disabled: true },
        { label: 'Disabled Checked', checked: true, disabled: true },
      ],
    }
  },
}
<\/script>

<template>
  <div class="demo">
    <BaseCheckbox v-for="item in states" :key="item.label" v-model="item.checked"
      :label="item.label" :disabled="item.disabled" :data-demo-state="item.state" />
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
`,Q={components:{BaseCheckbox:k},data(){return{choices:["Vue","CSS","Vite"],horizontal:["Vue"],vertical:["CSS"]}}},R={class:"demo"},W={class:"demo__fieldset"},X={class:"demo__options"},Y={class:"demo__fieldset"},Z={class:"demo__options demo__options--vertical"};function ee(o,e,l,u,t,d){const a=m("BaseCheckbox");return s(),i("div",R,[c("fieldset",W,[e[2]||(e[2]=c("legend",null,"Horizontal",-1)),c("div",X,[(s(!0),i(_,null,x(t.choices,n=>(s(),p(a,{key:n,modelValue:t.horizontal,"onUpdate:modelValue":e[0]||(e[0]=r=>t.horizontal=r),label:n,value:n},null,8,["modelValue","label","value"]))),128))])]),c("fieldset",Y,[e[3]||(e[3]=c("legend",null,"Vertical",-1)),c("div",Z,[(s(!0),i(_,null,x(t.choices,n=>(s(),p(a,{key:n,modelValue:t.vertical,"onUpdate:modelValue":e[1]||(e[1]=r=>t.vertical=r),label:n,value:n},null,8,["modelValue","label","value"]))),128))])])])}const ne=b(Q,[["render",ee],["__scopeId","data-v-fc1fafbe"]]),te=`<script>
import BaseCheckbox from '../../components/ui/BaseCheckbox.vue'

export default {
  components: { BaseCheckbox },
  data() {
    return {
      choices: ['Vue', 'CSS', 'Vite'],
      horizontal: ['Vue'],
      vertical: ['CSS'],
    }
  },
}
<\/script>

<template>
  <div class="demo">
    <fieldset class="demo__fieldset">
      <legend>Horizontal</legend>
      <div class="demo__options">
        <BaseCheckbox v-for="item in choices" :key="item" v-model="horizontal" :label="item" :value="item" />
      </div>
    </fieldset>
    <fieldset class="demo__fieldset">
      <legend>Vertical</legend>
      <div class="demo__options demo__options--vertical">
        <BaseCheckbox v-for="item in choices" :key="item" v-model="vertical" :label="item" :value="item" />
      </div>
    </fieldset>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
}

.demo__fieldset {
  min-width: 0;
  padding: 0;
  margin: 0;
  border: 0;
}

.demo__fieldset legend {
  padding: 0;
  margin-bottom: 8px;
  font-weight: 600;
}

.demo__options {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.demo__options--vertical {
  flex-direction: column;
}
</style>
`,oe={components:{BaseCheckbox:k},data(){return{options:["Button","Input","Select"],selected:["Button"]}},computed:{allSelected:{get(){return this.selected.length===this.options.length},set(o){this.selected=o?[...this.options]:[]}},partial(){return this.selected.length>0&&!this.allSelected}}},le={class:"demo"},se={class:"demo__options"};function ae(o,e,l,u,t,d){const a=m("BaseCheckbox");return s(),i("fieldset",le,[e[2]||(e[2]=c("legend",{class:"demo__legend"},"컴포넌트 선택",-1)),h(a,{modelValue:d.allSelected,"onUpdate:modelValue":e[0]||(e[0]=n=>d.allSelected=n),indeterminate:d.partial,label:"전체 선택"},null,8,["modelValue","indeterminate"]),c("div",se,[(s(!0),i(_,null,x(t.options,n=>(s(),p(a,{key:n,modelValue:t.selected,"onUpdate:modelValue":e[1]||(e[1]=r=>t.selected=r),label:n,value:n},null,8,["modelValue","label","value"]))),128))])])}const de=b(oe,[["render",ae],["__scopeId","data-v-8d1a5067"]]),ie=`<script>
import BaseCheckbox from '../../components/ui/BaseCheckbox.vue'

export default {
  components: { BaseCheckbox },
  data() {
    return { options: ['Button', 'Input', 'Select'], selected: ['Button'] }
  },
  computed: {
    allSelected: {
      get() {
        return this.selected.length === this.options.length
      },
      set(checked) {
        this.selected = checked ? [...this.options] : []
      },
    },
    partial() {
      return this.selected.length > 0 && !this.allSelected
    },
  },
}
<\/script>

<template>
  <fieldset class="demo">
    <legend class="demo__legend">컴포넌트 선택</legend>
    <BaseCheckbox v-model="allSelected" :indeterminate="partial" label="전체 선택" />
    <div class="demo__options">
      <BaseCheckbox v-for="item in options" :key="item" v-model="selected" :label="item" :value="item" />
    </div>
  </fieldset>
</template>

<style scoped>
.demo {
  min-width: 0;
  padding: 0;
  margin: 0;
  border: 0;
}

.demo__legend {
  padding: 0;
  margin-bottom: 8px;
  font-weight: 600;
}

.demo__options {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 12px;
}
</style>
`,ce={components:{BaseCheckbox:k},data(){return{subscribed:!1}}},re={class:"demo"};function ue(o,e,l,u,t,d){const a=m("BaseCheckbox");return s(),i("div",re,[h(a,{modelValue:t.subscribed,"onUpdate:modelValue":e[0]||(e[0]=n=>t.subscribed=n)},{description:V(()=>[...e[1]||(e[1]=[f("컴포넌트 가이드의 변경 소식을 이메일로 받습니다.",-1)])]),default:V(()=>[e[2]||(e[2]=f(" 업데이트 받기 ",-1))]),_:1},8,["modelValue"])])}const me=b(ce,[["render",ue],["__scopeId","data-v-8c9ad9ba"]]),pe=`<script>
import BaseCheckbox from '../../components/ui/BaseCheckbox.vue'

export default {
  components: { BaseCheckbox },
  data() {
    return {
      subscribed: false,
    }
  },
}
<\/script>

<template>
  <div class="demo">
    <BaseCheckbox v-model="subscribed">
      업데이트 받기
      <template #description>컴포넌트 가이드의 변경 소식을 이메일로 받습니다.</template>
    </BaseCheckbox>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
}

.demo :deep(.base-checkbox__indicator) {
  border-radius: 50%;
}
</style>
`,be={title:"Checkbox",description:"독립적인 항목을 선택하거나, 여러 항목의 선택 상태를 한 번에 제어할 때 사용합니다.",examples:[{title:"Basic Checkbox",description:"선택, 미선택, 일부 선택 상태를 확인합니다.",component:L,source:P},{title:"Checkbox State",description:"호버, 포커스, 비활성 상태를 비교합니다.",component:K,source:O},{title:"Checkbox Group",description:"가로와 세로로 배치한 그룹에서 여러 값을 독립적으로 선택합니다.",component:ne,source:te},{title:"Select All",description:"전체 선택과 개별 항목의 일부 선택 상태가 서로 연동됩니다.",component:de,source:ie},{title:"Additional Features",description:"라벨과 보조 설명을 함께 표시하고 체크 표시의 모양을 변경합니다.",component:me,source:pe}],props:[["modelValue","선택 여부 또는 그룹에서 선택한 값 목록","boolean | (string | number)[]","false"],["label","체크박스에 표시할 라벨","string","''"],["value","그룹에서 이 항목을 식별하는 값","string | number","undefined"],["disabled","선택 및 포커스 비활성화","boolean","false"],["indeterminate","일부 선택 표시","boolean","false"],["description","라벨 아래에 표시할 보조 설명","string","''"]],events:[["update:modelValue","선택 상태 또는 그룹 값 목록 갱신","boolean | (string | number)[]"],["change","사용자가 선택 상태를 바꿨을 때","(value, event: Event)"]],slots:[["default","체크박스 라벨. label 값을 대체합니다.","—"],["description","보조 설명. description 값을 대체합니다.","—"]],notes:["그룹에는 각 체크박스의 value를 지정하고 같은 배열을 v-model에 연결하세요.","일부 선택 여부는 선택된 배열을 기준으로 계산하세요. 전체 선택을 눌렀을 때는 그룹 모델 값을 업데이트하세요."]},he={components:{ComponentGuide:S},computed:{guide:()=>be}};function ke(o,e,l,u,t,d){const a=m("ComponentGuide");return s(),p(a,{guide:d.guide},null,8,["guide"])}const ve=b(he,[["render",ke]]);export{ve as default};
