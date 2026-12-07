import{d as u,e as m,a as g,b as h,C as y}from"./ComponentGuide-BoXJp-1F.js";import{k as f,_ as i,X as C,T as _,S as x,M as S,l as k,L,p as I,I as b,c as t,F as v,d as w,o as e,a as s,i as M,h as A,t as E,b as P}from"./index-CVxkevkB.js";import{S as $,P as D,L as G,A as R}from"./settings-C-KcbTRs.js";import{S as z,E as F,a as B,A as O}from"./search-DGFVPrgl.js";import{M as T}from"./minus-u_Dit8il.js";const q={name:"code",size:24,node:[["path",{d:"m16 18 6-6-6-6",key:"eg8j8"}],["path",{d:"m8 6-6 6 6 6",key:"ppft3o"}]]},X=f(q),j={ArrowRight:R,AtSign:O,Check:h,ChevronDown:g,ChevronRight:m,Code:X,Copy:u,Eye:B,EyeOff:F,Image:b,Layers:I,ListFilter:L,LoaderCircle:G,Menu:k,Minus:T,MousePointer2:S,Plus:D,Search:z,Settings:$,SquareCheck:x,TextCursorInput:_,X:C},V={computed:{icons:()=>j}},N={class:"icon-gallery","aria-label":"Lucide 아이콘"};function W(a,c,l,d,p,n){return e(),t("ul",N,[(e(!0),t(v,null,w(n.icons,(o,r)=>(e(),t("li",{key:r,class:"icon-gallery__item"},[(e(),s(M(o),{size:24,"aria-hidden":"true"})),A("code",null,E(r),1)]))),128))])}const H=i(V,[["render",W],["__scopeId","data-v-9b518b84"]]),J=`<script>
import {
  ArrowRight, AtSign, Check, ChevronDown, ChevronRight, Code, Copy,
  Eye, EyeOff, Image, Layers, ListFilter, LoaderCircle, Menu, Minus,
  MousePointer2, Plus, Search, Settings, SquareCheck, TextCursorInput, X,
} from '@lucide/vue'

const icons = {
  ArrowRight, AtSign, Check, ChevronDown, ChevronRight, Code, Copy,
  Eye, EyeOff, Image, Layers, ListFilter, LoaderCircle, Menu, Minus,
  MousePointer2, Plus, Search, Settings, SquareCheck, TextCursorInput, X,
}

export default {
  computed: {
    icons: () => icons,
  },
}
<\/script>

<template>
  <ul class="icon-gallery" aria-label="Lucide 아이콘">
    <li v-for="(icon, name) in icons" :key="name" class="icon-gallery__item">
      <component :is="icon" :size="24" aria-hidden="true" />
      <code>{{ name }}</code>
    </li>
  </ul>
</template>

<style scoped>
.icon-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 108px), 1fr));
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.icon-gallery__item {
  display: grid;
  min-width: 0;
  min-height: 76px;
  place-content: center;
  justify-items: center;
  gap: 5px;
  padding: 8px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #fff;
  color: #131c2e;
  text-align: center;
}
.icon-gallery__item code {
  color: #595959;
  font-size: 0.6875rem;
  overflow-wrap: anywhere;
}
</style>
`,K={title:"Icon",description:"가이드에서 사용하는 Lucide 아이콘의 모양과 import 이름을 확인할 수 있습니다.",examples:[{title:"Icon Gallery",description:"코드 보기에서 Options API 사용 예제를 복사할 수 있습니다.",component:H,source:J}],props:[["size","아이콘의 너비와 높이","number | string","24"],["color","아이콘 선 색상","string","currentColor"],["strokeWidth","아이콘 선 두께","number | string","2"]],notes:["필요한 아이콘만 @lucide/vue에서 이름으로 가져오세요.",'텍스트 옆의 장식용 아이콘은 aria-hidden="true"로 숨기세요. 아이콘만 있는 버튼에는 aria-label로 동작을 설명하세요.']},Q={components:{ComponentGuide:y},computed:{guide:()=>K}};function U(a,c,l,d,p,n){const o=P("ComponentGuide");return e(),s(o,{guide:n.guide},null,8,["guide"])}const te=i(Q,[["render",U]]);export{te as default};
