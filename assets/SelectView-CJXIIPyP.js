import{a as k,b as w,c as C,C as z}from"./ComponentGuide-x3C1D2u2.js";import{_ as g,X as I,a as r,i as b,F as h,e as f,m as j,h as v,f as S,k as B,n as x,d as m,o,t as _,g as A,b as O}from"./index-M18G--1w.js";const D={components:{Check:w,ChevronDown:k,X:I},inheritAttrs:!1,props:{modelValue:{type:[String,Number,Array],default:null},options:{type:Array,default:()=>[]},placeholder:{type:String,default:"선택하세요"},size:{type:String,default:"medium"},disabled:Boolean,multiple:Boolean,searchable:Boolean,clearable:Boolean,status:{type:String,default:"default"}},emits:["update:modelValue","change","open-change","clear"],data(){return{uid:C("select"),opened:!1,query:"",activeIndex:-1}},computed:{optionGroups(){const e=[];for(const l of this.options){const t=e.at(-1);Array.isArray(l.options)?e.push({label:l.label,options:l.options}):t&&t.label==null?t.options.push(l):e.push({label:null,options:[l]})}return e},values(){return Array.isArray(this.modelValue)?this.multiple?this.modelValue:[]:this.multiple||this.modelValue==null?[]:[this.modelValue]},allOptions(){return this.optionGroups.flatMap(e=>e.options)},selected(){return this.values.map(e=>this.allOptions.find(l=>l.value===e)??{label:String(e),value:e})},visibleGroups(){const e=this.searchable?this.query.trim().toLocaleLowerCase():"";let l=0;return this.optionGroups.map(t=>({label:t.label,options:t.options.filter(u=>String(u.label).toLocaleLowerCase().includes(e)).map(u=>({...u,index:l++}))})).filter(t=>t.options.length)},visibleOptions(){return this.visibleGroups.flatMap(e=>e.options)},enabledOptions(){return this.visibleOptions.filter(e=>!e.disabled)},inputValue(){return this.opened&&this.searchable?this.query:this.multiple?"":this.selected[0]?.label??""},activeId(){return this.activeIndex<0?void 0:`${this.uid}-option-${this.activeIndex}`}},watch:{disabled(e){e&&this.setOpen(!1)}},mounted(){document.addEventListener("pointerdown",this.onClickOutside)},beforeUnmount(){document.removeEventListener("pointerdown",this.onClickOutside)},methods:{focusOption(e){this.activeIndex=e??-1,!(this.activeIndex<0)&&this.$nextTick(()=>{const l=this.$refs.list,t=l?.querySelector(`[data-index="${this.activeIndex}"]`);if(!t||!l)return;const u=t.getBoundingClientRect(),n=l.getBoundingClientRect();u.top<n.top&&(l.scrollTop+=u.top-n.top),u.bottom>n.bottom&&(l.scrollTop+=u.bottom-n.bottom)})},setOpen(e,l=!1){if(!(this.opened===e||e&&this.disabled)){if(this.opened=e,this.query="",e){const t=l?this.enabledOptions.at(-1):this.enabledOptions.find(u=>this.values.includes(u.value))??this.enabledOptions[0];this.focusOption(t?.index)}else this.activeIndex=-1;this.$emit("open-change",e)}},toggle(){this.$refs.control?.focus(),this.setOpen(!this.opened)},update(e){this.$emit("update:modelValue",e),this.$emit("change",e)},choose(e){if(!(!e||e.disabled)){if(this.multiple){const l=this.values.includes(e.value)?this.values.filter(t=>t!==e.value):[...this.values,e.value];this.update(l),this.query&&(this.query="",this.focusOption(this.enabledOptions.find(t=>t.value===e.value)?.index))}else this.update(e.value),this.setOpen(!1);this.$refs.control?.focus()}},clear(){this.update(this.multiple?[]:null),this.$emit("clear"),this.$refs.control?.focus()},filter(e){this.setOpen(!0),this.query=e.target.value,this.focusOption(this.enabledOptions[0]?.index)},moveSelection(e){if(!this.opened){this.setOpen(!0,e===-1);return}const l=this.enabledOptions;if(!l.length)return;const t=l.findIndex(n=>n.index===this.activeIndex),u=t===-1?e===1?0:l.length-1:(t+e+l.length)%l.length;this.focusOption(l[u]?.index)},onKeydown(e){if(e.isComposing)return;const{key:l}=e;l==="ArrowDown"||l==="ArrowUp"?(e.preventDefault(),this.moveSelection(l==="ArrowDown"?1:-1)):l==="Enter"||l===" "&&!this.searchable?(e.preventDefault(),this.opened?this.choose(this.visibleOptions[this.activeIndex]):this.setOpen(!0)):l==="Escape"&&this.opened&&(e.preventDefault(),e.stopPropagation(),this.setOpen(!1))},onClickOutside(e){this.$refs.root?.contains(e.target)||this.setOpen(!1)},onFocusOut(e){this.$refs.root?.contains(e.relatedTarget)||this.setOpen(!1)}}},G=["disabled","readonly","value","placeholder","aria-expanded","aria-controls","aria-activedescendant","aria-autocomplete","aria-invalid"],F=["disabled","aria-label"],U=["id","aria-label","aria-multiselectable"],$=["role","aria-label"],E={key:0,class:"base-select__group-label","aria-hidden":"true"},L=["id","data-index","aria-selected","aria-disabled","onClick"],M={key:0,class:"base-select__empty",role:"option","aria-disabled":"true","aria-selected":"false"};function q(e,l,t,u,n,s){const c=m("X"),a=m("ChevronDown"),d=m("Check");return o(),r("div",{ref:"root",class:x(["base-select",`base-select--${t.size}`]),onFocusout:l[7]||(l[7]=(...i)=>s.onFocusOut&&s.onFocusOut(...i))},[b("div",{class:x(["base-select__field",{"base-select__field--open":n.opened||e.$attrs["data-demo-state"]==="focus","base-select__field--disabled":t.disabled,"base-select__field--error":t.status==="error"}])},[(o(!0),r(h,null,f(t.multiple?s.selected:[],i=>(o(),r("span",{key:i.value,class:"base-select__chip"},_(i.label),1))),128)),b("input",j(e.$attrs,{ref:"control",class:"base-select__control",role:"combobox",disabled:t.disabled,readonly:!t.searchable,value:s.inputValue,placeholder:s.selected.length&&t.multiple?"":t.placeholder,"aria-expanded":n.opened,"aria-controls":n.opened?n.uid:void 0,"aria-activedescendant":n.opened?s.activeId:void 0,"aria-autocomplete":t.searchable?"list":"none","aria-invalid":t.status==="error"||void 0,onClick:l[0]||(l[0]=i=>s.setOpen(t.searchable||!n.opened)),onInput:l[1]||(l[1]=(...i)=>s.filter&&s.filter(...i)),onKeydown:l[2]||(l[2]=(...i)=>s.onKeydown&&s.onKeydown(...i))}),null,16,G),t.clearable&&s.values.length&&!t.disabled?(o(),r("button",{key:0,class:"base-select__action",type:"button","aria-label":"선택 지우기",onClick:l[3]||(l[3]=(...i)=>s.clear&&s.clear(...i))},[v(c,{size:14,"aria-hidden":"true"})])):S("",!0),b("button",{class:"base-select__action",type:"button",tabindex:"-1",disabled:t.disabled,"aria-label":n.opened?"옵션 닫기":"옵션 열기",onMousedown:l[4]||(l[4]=B(()=>{},["prevent"])),onClick:l[5]||(l[5]=(...i)=>s.toggle&&s.toggle(...i))},[v(a,{size:16,"aria-hidden":"true",class:"base-select__chevron"})],40,F)],2),n.opened?(o(),r("div",{key:0,id:n.uid,ref:"list",class:"base-select__list",role:"listbox","aria-label":e.$attrs["aria-label"]??"선택 옵션","aria-multiselectable":t.multiple||void 0},[(o(!0),r(h,null,f(s.visibleGroups,(i,V)=>(o(),r("div",{key:V,role:i.label?"group":"presentation","aria-label":i.label||void 0},[i.label?(o(),r("div",E,_(i.label),1)):S("",!0),(o(!0),r(h,null,f(i.options,p=>(o(),r("div",{id:`${n.uid}-option-${p.index}`,key:p.value,"data-index":p.index,class:x(["base-select__option",{"base-select__option--active":p.index===n.activeIndex}]),role:"option","aria-selected":s.values.includes(p.value),"aria-disabled":p.disabled||void 0,onMousedown:l[6]||(l[6]=B(()=>{},["prevent"])),onClick:Se=>s.choose(p)},[A(_(p.label)+" ",1),s.values.includes(p.value)?(o(),O(d,{key:0,size:16,"aria-hidden":"true"})):S("",!0)],42,L))),128))],8,$))),128)),s.visibleOptions.length?S("",!0):(o(),r("div",M," 선택할 항목이 없습니다. "))],8,U)):S("",!0)],34)}const y=g(D,[["render",q],["__scopeId","data-v-e1d803c2"]]),T={components:{BaseSelect:y},data(){return{options:[{label:"서울",value:"seoul"},{label:"부산",value:"busan"},{label:"제주",value:"jeju"}],examples:[{label:"Default",value:null},{label:"Placeholder",value:null,placeholder:"도시를 선택하세요"},{label:"Selected Value",value:"seoul"}]}}},R={class:"demo"},N=["id"];function K(e,l,t,u,n,s){const c=m("BaseSelect");return o(),r("div",R,[(o(!0),r(h,null,f(n.examples,a=>(o(),r("div",{key:a.label,class:"demo__item"},[b("span",{class:"demo__label",id:"select-basic-"+a.label.replaceAll(" ","-")},_(a.label),9,N),v(c,{modelValue:a.value,"onUpdate:modelValue":d=>a.value=d,options:n.options,placeholder:a.placeholder,"aria-labelledby":"select-basic-"+a.label.replaceAll(" ","-")},null,8,["modelValue","onUpdate:modelValue","options","placeholder","aria-labelledby"])]))),128))])}const P=g(T,[["render",K],["__scopeId","data-v-b7e20c65"]]),X=`<script>
import BaseSelect from '../../components/ui/BaseSelect.vue'

export default {
  components: { BaseSelect },
  data() {
    return {
      options: [
        { label: '서울', value: 'seoul' },
        { label: '부산', value: 'busan' },
        { label: '제주', value: 'jeju' },
      ],
      examples: [
        { label: 'Default', value: null },
        { label: 'Placeholder', value: null, placeholder: '도시를 선택하세요' },
        { label: 'Selected Value', value: 'seoul' },
      ],
    }
  },
}
<\/script>

<template>
  <div class="demo">
    <div v-for="item in examples" :key="item.label" class="demo__item">
      <span class="demo__label" :id="'select-basic-' + item.label.replaceAll(' ', '-')">{{ item.label }}</span>
      <BaseSelect v-model="item.value" :options="options" :placeholder="item.placeholder"
        :aria-labelledby="'select-basic-' + item.label.replaceAll(' ', '-')" />
    </div>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  gap: 16px;
  align-items: end;
}

.demo__item {
  display: grid;
  gap: 4px;
  min-width: 0;
}

.demo__label {
  color: #595959;
  font-size: 0.8125rem;
  font-weight: 600;
}
</style>
`,H={components:{BaseSelect:y},data(){return{options:[{label:"서울",value:"seoul"},{label:"부산",value:"busan"},{label:"제주",value:"jeju"}],values:{small:null,medium:null,large:null}}}},J={class:"demo"},Q=["for"];function W(e,l,t,u,n,s){const c=m("BaseSelect");return o(),r("div",J,[(o(),r(h,null,f({small:"Small",medium:"Medium",large:"Large"},(a,d)=>b("div",{key:d,class:"demo__item"},[b("label",{class:"demo__label",for:"select-size-"+d},_(a),9,Q),v(c,{id:"select-size-"+d,modelValue:n.values[d],"onUpdate:modelValue":i=>n.values[d]=i,options:n.options,size:d},null,8,["id","modelValue","onUpdate:modelValue","options","size"])])),64))])}const Y=g(H,[["render",W],["__scopeId","data-v-6d1dcb7e"]]),Z=`<script>
import BaseSelect from '../../components/ui/BaseSelect.vue'

export default {
  components: { BaseSelect },
  data() {
    return {
      options: [
        { label: '서울', value: 'seoul' },
        { label: '부산', value: 'busan' },
        { label: '제주', value: 'jeju' },
      ],
      values: { small: null, medium: null, large: null },
    }
  },
}
<\/script>

<template>
  <div class="demo">
    <div v-for="(label, size) in { small: 'Small', medium: 'Medium', large: 'Large' }" :key="size" class="demo__item">
      <label class="demo__label" :for="'select-size-' + size">{{ label }}</label>
      <BaseSelect :id="'select-size-' + size" v-model="values[size]"
        :options="options" :size="size" />
    </div>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  gap: 16px;
  align-items: end;
}

.demo__item {
  display: grid;
  gap: 4px;
  min-width: 0;
}

.demo__label {
  color: #595959;
  font-size: 0.8125rem;
  font-weight: 600;
}
</style>
`,ee={components:{BaseSelect:y},data(){return{options:[{label:"서울",value:"seoul"},{label:"부산",value:"busan"},{label:"제주",value:"jeju"}],examples:[{label:"Default",value:null},{label:"Focus",value:null,state:"focus"},{label:"Disabled",value:"seoul",disabled:!0},{label:"Error",value:null,status:"error"}]}}},le={class:"demo"},te=["for"];function ne(e,l,t,u,n,s){const c=m("BaseSelect");return o(),r("div",le,[(o(!0),r(h,null,f(n.examples,a=>(o(),r("div",{key:a.label,class:"demo__item"},[b("label",{class:"demo__label",for:"select-state-"+a.label},_(a.label),9,te),v(c,{id:"select-state-"+a.label,modelValue:a.value,"onUpdate:modelValue":d=>a.value=d,options:n.options,disabled:a.disabled,status:a.status,"data-demo-state":a.state},null,8,["id","modelValue","onUpdate:modelValue","options","disabled","status","data-demo-state"])]))),128))])}const ae=g(ee,[["render",ne],["__scopeId","data-v-d132c44c"]]),se=`<script>
import BaseSelect from '../../components/ui/BaseSelect.vue'

export default {
  components: { BaseSelect },
  data() {
    return {
      options: [
        { label: '서울', value: 'seoul' },
        { label: '부산', value: 'busan' },
        { label: '제주', value: 'jeju' },
      ],
      examples: [
        { label: 'Default', value: null },
        { label: 'Focus', value: null, state: 'focus' },
        { label: 'Disabled', value: 'seoul', disabled: true },
        { label: 'Error', value: null, status: 'error' },
      ],
    }
  },
}
<\/script>

<template>
  <div class="demo">
    <div v-for="item in examples" :key="item.label" class="demo__item">
      <label class="demo__label" :for="'select-state-' + item.label">{{ item.label }}</label>
      <BaseSelect :id="'select-state-' + item.label" v-model="item.value" :options="options"
        :disabled="item.disabled" :status="item.status" :data-demo-state="item.state" />
    </div>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  gap: 16px;
  align-items: end;
}

.demo__item {
  display: grid;
  gap: 4px;
  min-width: 0;
}

.demo__label {
  color: #595959;
  font-size: 0.8125rem;
  font-weight: 600;
}
</style>
`,oe={components:{BaseSelect:y},data(){const e=[{label:"서울",value:"seoul"},{label:"부산",value:"busan"},{label:"제주",value:"jeju"}],l=[{label:"수도권",options:[e[0],{label:"인천",value:"incheon"}]},{label:"그 외 지역",options:[e[1],e[2]]}];return{options:e,examples:[{label:"Single Select",value:null},{label:"Multiple Select",value:["seoul"],multiple:!0},{label:"Searchable Select",value:null,searchable:!0},{label:"Clearable Select",value:"busan",clearable:!0},{label:"Grouped Options",value:null,options:l}]}}},ie={class:"demo"},re=["for"];function ue(e,l,t,u,n,s){const c=m("BaseSelect");return o(),r("div",ie,[(o(!0),r(h,null,f(n.examples,(a,d)=>(o(),r("div",{key:a.label,class:"demo__item"},[b("label",{class:"demo__label",for:"select-type-"+d},_(a.label),9,re),v(c,{id:"select-type-"+d,modelValue:a.value,"onUpdate:modelValue":i=>a.value=i,options:a.options??n.options,multiple:a.multiple,searchable:a.searchable,clearable:a.clearable},null,8,["id","modelValue","onUpdate:modelValue","options","multiple","searchable","clearable"])]))),128))])}const de=g(oe,[["render",ue],["__scopeId","data-v-487b7cb1"]]),ce=`<script>
import BaseSelect from '../../components/ui/BaseSelect.vue'

export default {
  components: { BaseSelect },
  data() {
    const options = [
      { label: '서울', value: 'seoul' },
      { label: '부산', value: 'busan' },
      { label: '제주', value: 'jeju' },
    ]
    const grouped = [
      { label: '수도권', options: [options[0], { label: '인천', value: 'incheon' }] },
      { label: '그 외 지역', options: [options[1], options[2]] },
    ]

    return {
      options,
      examples: [
        { label: 'Single Select', value: null },
        { label: 'Multiple Select', value: ['seoul'], multiple: true },
        { label: 'Searchable Select', value: null, searchable: true },
        { label: 'Clearable Select', value: 'busan', clearable: true },
        { label: 'Grouped Options', value: null, options: grouped },
      ],
    }
  },
}
<\/script>

<template>
  <div class="demo">
    <div v-for="(item, index) in examples" :key="item.label" class="demo__item">
      <label class="demo__label" :for="'select-type-' + index">{{ item.label }}</label>
      <BaseSelect :id="'select-type-' + index" v-model="item.value" :options="item.options ?? options"
        :multiple="item.multiple" :searchable="item.searchable" :clearable="item.clearable" />
    </div>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  gap: 16px;
  align-items: end;
}

.demo__item {
  display: grid;
  gap: 4px;
  min-width: 0;
}

.demo__label {
  color: #595959;
  font-size: 0.8125rem;
  font-weight: 600;
}
</style>
`,pe={components:{BaseSelect:y},data(){return{value:null,options:[{label:"Vue",value:"vue"},{label:"React (선택 불가)",value:"react",disabled:!0},{label:"Svelte",value:"svelte"}]}}},me={class:"demo"};function be(e,l,t,u,n,s){const c=m("BaseSelect");return o(),r("div",me,[v(c,{modelValue:n.value,"onUpdate:modelValue":l[0]||(l[0]=a=>n.value=a),options:n.options,searchable:"",clearable:"","aria-label":"프레임워크",placeholder:"프레임워크 검색"},null,8,["modelValue","options"]),v(c,{options:[],"aria-label":"빈 옵션 목록",placeholder:"빈 옵션 목록"})])}const ve=g(pe,[["render",be],["__scopeId","data-v-88a20dfc"]]),he=`<script>
import BaseSelect from '../../components/ui/BaseSelect.vue'

export default {
  components: { BaseSelect },
  data() {
    return {
      value: null,
      options: [
        { label: 'Vue', value: 'vue' },
        { label: 'React (선택 불가)', value: 'react', disabled: true },
        { label: 'Svelte', value: 'svelte' },
      ],
    }
  },
}
<\/script>

<template>
  <div class="demo">
    <BaseSelect v-model="value" :options="options" searchable clearable
      aria-label="프레임워크" placeholder="프레임워크 검색" />
    <BaseSelect :options="[]" aria-label="빈 옵션 목록" placeholder="빈 옵션 목록" />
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
`,fe={title:"Select",description:"옵션 목록에서 하나 또는 여러 개의 값을 선택할 때 사용합니다.",examples:[{title:"Basic Select",description:"기본 옵션 목록, 플레이스홀더, 미리 선택된 값을 확인합니다.",component:P,source:X},{title:"Select Size",description:"같은 옵션 목록을 세 가지 높이로 표시합니다.",component:Y,source:Z},{title:"Select State",description:"포커스, 비활성화, 오류 표시 상태를 비교합니다.",component:ae,source:se},{title:"Select Type",description:"단일·다중 선택, 검색, 초기화, 옵션 그룹을 사용할 수 있습니다.",component:de,source:ce},{title:"Additional Features",description:"키보드로 옵션을 선택하고 선택할 수 없는 옵션과 빈 목록을 확인합니다.",component:ve,source:he}],props:[["modelValue","선택한 값. 다중 선택은 배열을 사용합니다.","string | number | (string | number)[] | null","null"],["options","선택 목록. 객체 항목에는 label, value, 선택적 disabled를 사용하고 그룹에는 label과 options를 사용합니다.","(Option | OptionGroup)[]","[]"],["placeholder","선택한 값이 없을 때 표시할 문구","string","'선택하세요'"],["size","선택 필드 크기","'small' | 'medium' | 'large'","'medium'"],["disabled","드롭다운 조작 비활성화","boolean","false"],["multiple","여러 옵션 선택 허용","boolean","false"],["searchable","입력한 문구로 옵션 필터링","boolean","false"],["clearable","선택 초기화 버튼 활성화","boolean","false"],["status","선택 필드의 유효성 표시","'default' | 'error'","'default'"]],events:[["update:modelValue","선택하거나 지우면 바인딩 값 갱신","string | number | (string | number)[] | null"],["change","선택값을 변경했을 때","string | number | (string | number)[] | null"],["open-change","목록이 열리거나 닫혔을 때","boolean"],["clear","선택 지우기 버튼을 눌렀을 때","—"]],notes:["옵션 value는 그룹 전체에서 고유하게 지정하세요. 다중 선택의 초기값은 빈 배열로 설정할 수 있습니다.","방향키로 옵션을 이동하고 Enter 키로 선택합니다. Escape 키나 외부 클릭으로 목록을 닫을 수 있습니다.","label 요소의 for와 선택 필드의 id를 연결하거나 aria-label을 지정하세요."]},_e={components:{ComponentGuide:z},computed:{guide:()=>fe}};function ge(e,l,t,u,n,s){const c=m("ComponentGuide");return o(),O(c,{guide:s.guide},null,8,["guide"])}const Be=g(_e,[["render",ge]]);export{Be as default};
