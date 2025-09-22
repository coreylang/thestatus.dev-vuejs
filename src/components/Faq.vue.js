import { ref } from 'vue';
const faqs = [
    {
        q: "What is The Status?",
        a: "The Status is a real-time food order tracking system. As soon as an order is placed, it appears on the order status screen with the customer’s name and current status."
    },
    {
        q: "How does it update?",
        a: "The system automatically updates as the kitchen progresses. Orders move from Received → Preparing → Ready without manual refresh."
    },
    {
        q: "Can customers see their name?",
        a: "Yes. Each order displays the customer’s first name and last initial, so they can easily identify their order while keeping privacy intact."
    },
    {
        q: "Does it work on mobile?",
        a: "Absolutely. The Status is designed to be responsive, so customers can check their order status on phones, tablets, or large in-store displays."
    },
    {
        q: "Can I customize the theme?",
        a: "Yes. The Status supports brand theming with semantic tokens, so you can align colors, fonts, and styles with your restaurant’s identity."
    }
];
const openIndex = ref(null);
function toggle(index) {
    openIndex.value = openIndex.value === index ? null : index;
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_elements;
let __VLS_components;
let __VLS_directives;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_elements.section, __VLS_elements.section)({
    id: "faq",
    ...{ class: "bg-gradient-to-br from-citrus-100 via-basil-100 to-blueberry-100 py-20 px-6" },
});
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "mx-auto max-w-4xl" },
});
__VLS_asFunctionalElement(__VLS_elements.h2, __VLS_elements.h2)({
    ...{ class: "text-center font-display text-3xl md:text-4xl text-ink-300 dark:text-ink-50" },
});
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "mt-12 space-y-4" },
});
for (const [item, i] of __VLS_getVForSourceType((__VLS_ctx.faqs))) {
    // @ts-ignore
    [faqs,];
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        key: (i),
        ...{ class: "rounded-lg bg-white dark:bg-ink-800 shadow-[var(--shadow-subtle)] overflow-hidden" },
    });
    __VLS_asFunctionalElement(__VLS_elements.button, __VLS_elements.button)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.toggle(i);
                // @ts-ignore
                [toggle,];
            } },
        ...{ class: "w-full flex justify-between items-center px-6 py-4 text-left font-semibold text-lg text-brand focus:outline-none" },
    });
    __VLS_asFunctionalElement(__VLS_elements.span, __VLS_elements.span)({});
    (item.q);
    __VLS_asFunctionalElement(__VLS_elements.svg, __VLS_elements.svg)({
        ...{ class: (['h-5 w-5 transition-transform duration-300', __VLS_ctx.openIndex === i ? 'rotate-180' : 'rotate-0']) },
        xmlns: "http://www.w3.org/2000/svg",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor",
    });
    // @ts-ignore
    [openIndex,];
    __VLS_asFunctionalElement(__VLS_elements.path)({
        'stroke-linecap': "round",
        'stroke-linejoin': "round",
        'stroke-width': "2",
        d: "M19 9l-7 7-7-7",
    });
    const __VLS_0 = {}.transition;
    /** @type {[typeof __VLS_components.Transition, typeof __VLS_components.transition, typeof __VLS_components.Transition, typeof __VLS_components.transition, ]} */ ;
    // @ts-ignore
    Transition;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        name: "accordion",
        persisted: true,
    }));
    const __VLS_2 = __VLS_1({
        name: "accordion",
        persisted: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    const { default: __VLS_4 } = __VLS_3.slots;
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        ...{ class: "px-6 pb-4 text-ink-600 dark:text-ink-300" },
    });
    __VLS_asFunctionalDirective(__VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.openIndex === i) }, null, null);
    // @ts-ignore
    [openIndex,];
    (item.a);
    var __VLS_3;
}
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "mt-16 text-center" },
});
__VLS_asFunctionalElement(__VLS_elements.h3, __VLS_elements.h3)({
    ...{ class: "text-xl font-semibold text-ink-300 dark:text-ink-50" },
});
__VLS_asFunctionalElement(__VLS_elements.p, __VLS_elements.p)({
    ...{ class: "mt-2 text-ink-500 dark:text-ink-300" },
});
__VLS_asFunctionalElement(__VLS_elements.span, __VLS_elements.span)({
    ...{ class: "font-semibold" },
});
__VLS_asFunctionalElement(__VLS_elements.a, __VLS_elements.a)({
    href: "/contact",
    ...{ class: "mt-6 inline-block rounded-lg bg-accent px-6 py-3 font-semibold text-white shadow-[var(--shadow-subtle)] hover:shadow-[var(--shadow-floating)] transition" },
});
/** @type {__VLS_StyleScopedClasses['bg-gradient-to-br']} */ ;
/** @type {__VLS_StyleScopedClasses['from-citrus-100']} */ ;
/** @type {__VLS_StyleScopedClasses['via-basil-100']} */ ;
/** @type {__VLS_StyleScopedClasses['to-blueberry-100']} */ ;
/** @type {__VLS_StyleScopedClasses['py-20']} */ ;
/** @type {__VLS_StyleScopedClasses['px-6']} */ ;
/** @type {__VLS_StyleScopedClasses['mx-auto']} */ ;
/** @type {__VLS_StyleScopedClasses['max-w-4xl']} */ ;
/** @type {__VLS_StyleScopedClasses['text-center']} */ ;
/** @type {__VLS_StyleScopedClasses['font-display']} */ ;
/** @type {__VLS_StyleScopedClasses['text-3xl']} */ ;
/** @type {__VLS_StyleScopedClasses['md:text-4xl']} */ ;
/** @type {__VLS_StyleScopedClasses['text-ink-300']} */ ;
/** @type {__VLS_StyleScopedClasses['dark:text-ink-50']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-12']} */ ;
/** @type {__VLS_StyleScopedClasses['space-y-4']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded-lg']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-white']} */ ;
/** @type {__VLS_StyleScopedClasses['dark:bg-ink-800']} */ ;
/** @type {__VLS_StyleScopedClasses['shadow-[var(--shadow-subtle)]']} */ ;
/** @type {__VLS_StyleScopedClasses['overflow-hidden']} */ ;
/** @type {__VLS_StyleScopedClasses['w-full']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-between']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['px-6']} */ ;
/** @type {__VLS_StyleScopedClasses['py-4']} */ ;
/** @type {__VLS_StyleScopedClasses['text-left']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['text-lg']} */ ;
/** @type {__VLS_StyleScopedClasses['text-brand']} */ ;
/** @type {__VLS_StyleScopedClasses['focus:outline-none']} */ ;
/** @type {__VLS_StyleScopedClasses['h-5']} */ ;
/** @type {__VLS_StyleScopedClasses['w-5']} */ ;
/** @type {__VLS_StyleScopedClasses['transition-transform']} */ ;
/** @type {__VLS_StyleScopedClasses['duration-300']} */ ;
/** @type {__VLS_StyleScopedClasses['px-6']} */ ;
/** @type {__VLS_StyleScopedClasses['pb-4']} */ ;
/** @type {__VLS_StyleScopedClasses['text-ink-600']} */ ;
/** @type {__VLS_StyleScopedClasses['dark:text-ink-300']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-16']} */ ;
/** @type {__VLS_StyleScopedClasses['text-center']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xl']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['text-ink-300']} */ ;
/** @type {__VLS_StyleScopedClasses['dark:text-ink-50']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-ink-500']} */ ;
/** @type {__VLS_StyleScopedClasses['dark:text-ink-300']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-6']} */ ;
/** @type {__VLS_StyleScopedClasses['inline-block']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded-lg']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-accent']} */ ;
/** @type {__VLS_StyleScopedClasses['px-6']} */ ;
/** @type {__VLS_StyleScopedClasses['py-3']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['text-white']} */ ;
/** @type {__VLS_StyleScopedClasses['shadow-[var(--shadow-subtle)]']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:shadow-[var(--shadow-floating)]']} */ ;
/** @type {__VLS_StyleScopedClasses['transition']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup: () => ({
        faqs: faqs,
        openIndex: openIndex,
        toggle: toggle,
    }),
});
export default (await import('vue')).defineComponent({});
; /* PartiallyEnd: #4569/main.vue */
