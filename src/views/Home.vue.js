import Hero from '@/components/Hero.vue';
import HowItWorks from '@/components/HowItWorks.vue';
import Faq from '@/components/Faq.vue';
import About from '@/components/About.vue';
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_elements;
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({});
/** @type {[typeof Hero, ]} */ ;
// @ts-ignore
const __VLS_0 = __VLS_asFunctionalComponent(Hero, new Hero({}));
const __VLS_1 = __VLS_0({}, ...__VLS_functionalComponentArgsRest(__VLS_0));
/** @type {[typeof HowItWorks, ]} */ ;
// @ts-ignore
const __VLS_4 = __VLS_asFunctionalComponent(HowItWorks, new HowItWorks({}));
const __VLS_5 = __VLS_4({}, ...__VLS_functionalComponentArgsRest(__VLS_4));
/** @type {[typeof Faq, ]} */ ;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent(Faq, new Faq({}));
const __VLS_9 = __VLS_8({}, ...__VLS_functionalComponentArgsRest(__VLS_8));
/** @type {[typeof About, ]} */ ;
// @ts-ignore
const __VLS_12 = __VLS_asFunctionalComponent(About, new About({}));
const __VLS_13 = __VLS_12({}, ...__VLS_functionalComponentArgsRest(__VLS_12));
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup: () => ({
        Hero: Hero,
        HowItWorks: HowItWorks,
        Faq: Faq,
        About: About,
    }),
});
export default (await import('vue')).defineComponent({});
; /* PartiallyEnd: #4569/main.vue */
