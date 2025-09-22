import { useRoute } from 'vue-router';
import { computed } from 'vue';
import footerLogo from '../assets/footer-logo.png';
const route = useRoute();
const hideLinks = computed(() => {
    return ['/contact', '/demo'].includes(route.path);
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_elements;
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_elements.footer, __VLS_elements.footer)({
    ...{ class: "mt-auto bg-[var(--color-surface)] border-t border-ink-100 dark:border-ink-800" },
});
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "mx-auto max-w-7xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6" },
});
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "flex items-center gap-2" },
});
__VLS_asFunctionalElement(__VLS_elements.img)({
    src: (__VLS_ctx.footerLogo),
    alt: "The Status",
    ...{ class: "w-30" },
});
// @ts-ignore
[footerLogo,];
__VLS_asFunctionalElement(__VLS_elements.nav, __VLS_elements.nav)({
    ...{ class: "flex gap-6 text-sm font-medium" },
});
if (__VLS_ctx.hideLinks) {
    // @ts-ignore
    [hideLinks,];
    const __VLS_0 = {}.RouterLink;
    /** @type {[typeof __VLS_components.RouterLink, typeof __VLS_components.routerLink, typeof __VLS_components.RouterLink, typeof __VLS_components.routerLink, ]} */ ;
    // @ts-ignore
    RouterLink;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        to: "/",
        ...{ class: "hover:text-basil-600" },
    }));
    const __VLS_2 = __VLS_1({
        to: "/",
        ...{ class: "hover:text-basil-600" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    const { default: __VLS_4 } = __VLS_3.slots;
    var __VLS_3;
}
if (!__VLS_ctx.hideLinks) {
    // @ts-ignore
    [hideLinks,];
    __VLS_asFunctionalElement(__VLS_elements.a, __VLS_elements.a)({
        href: "#top",
    });
}
if (!__VLS_ctx.hideLinks) {
    // @ts-ignore
    [hideLinks,];
    __VLS_asFunctionalElement(__VLS_elements.a, __VLS_elements.a)({
        href: "#how-it-works",
        ...{ class: "hover:text-citrus-600" },
    });
}
if (!__VLS_ctx.hideLinks) {
    // @ts-ignore
    [hideLinks,];
    __VLS_asFunctionalElement(__VLS_elements.a, __VLS_elements.a)({
        href: "#faq",
        ...{ class: "hover:text-blueberry-600" },
    });
}
if (!__VLS_ctx.hideLinks) {
    // @ts-ignore
    [hideLinks,];
    __VLS_asFunctionalElement(__VLS_elements.a, __VLS_elements.a)({
        href: "#about",
        ...{ class: "hover:text-eggplant-600" },
    });
}
const __VLS_5 = {}.RouterLink;
/** @type {[typeof __VLS_components.RouterLink, typeof __VLS_components.routerLink, typeof __VLS_components.RouterLink, typeof __VLS_components.routerLink, ]} */ ;
// @ts-ignore
RouterLink;
// @ts-ignore
const __VLS_6 = __VLS_asFunctionalComponent(__VLS_5, new __VLS_5({
    to: "/demo",
    ...{ class: "hover:text-basil-600" },
}));
const __VLS_7 = __VLS_6({
    to: "/demo",
    ...{ class: "hover:text-basil-600" },
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
const { default: __VLS_9 } = __VLS_8.slots;
var __VLS_8;
const __VLS_10 = {}.RouterLink;
/** @type {[typeof __VLS_components.RouterLink, typeof __VLS_components.routerLink, typeof __VLS_components.RouterLink, typeof __VLS_components.routerLink, ]} */ ;
// @ts-ignore
RouterLink;
// @ts-ignore
const __VLS_11 = __VLS_asFunctionalComponent(__VLS_10, new __VLS_10({
    to: "/contact",
    ...{ class: "hover:text-citrus-600" },
}));
const __VLS_12 = __VLS_11({
    to: "/contact",
    ...{ class: "hover:text-citrus-600" },
}, ...__VLS_functionalComponentArgsRest(__VLS_11));
const { default: __VLS_14 } = __VLS_13.slots;
var __VLS_13;
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "flex gap-4" },
});
__VLS_asFunctionalElement(__VLS_elements.a, __VLS_elements.a)({
    href: "#",
    ...{ class: "text-ink-400 hover:text-tomato-600" },
    'aria-label': "Twitter",
});
__VLS_asFunctionalElement(__VLS_elements.svg, __VLS_elements.svg)({
    xmlns: "http://www.w3.org/2000/svg",
    ...{ class: "h-5 w-5" },
    fill: "currentColor",
    viewBox: "0 0 24 24",
});
__VLS_asFunctionalElement(__VLS_elements.path)({
    d: "M19.633 7.997c.013.18.013.36.013.54 0 5.49-4.178 11.82-11.82 11.82-2.35 0-4.54-.69-6.38-1.87.33.04.65.06.99.06 1.95 0 3.74-.66 5.16-1.77a4.16 4.16 0 0 1-3.88-2.88c.25.04.5.07.76.07.36 0 .72-.05 1.05-.14a4.15 4.15 0 0 1-3.33-4.07v-.05c.56.31 1.2.5 1.88.52a4.15 4.15 0 0 1-1.85-3.46c0-.76.2-1.47.56-2.08a11.8 11.8 0 0 0 8.57 4.35 4.69 4.69 0 0 1-.1-.95 4.15 4.15 0 0 1 7.18-2.84 8.2 8.2 0 0 0 2.63-1 4.13 4.13 0 0 1-1.82 2.29 8.3 8.3 0 0 0 2.39-.65 8.9 8.9 0 0 1-2.08 2.16z",
});
__VLS_asFunctionalElement(__VLS_elements.a, __VLS_elements.a)({
    href: "#",
    ...{ class: "text-ink-400 hover:text-blueberry-600" },
    'aria-label': "Instagram",
});
__VLS_asFunctionalElement(__VLS_elements.svg, __VLS_elements.svg)({
    xmlns: "http://www.w3.org/2000/svg",
    ...{ class: "h-5 w-5" },
    fill: "currentColor",
    viewBox: "0 0 24 24",
});
__VLS_asFunctionalElement(__VLS_elements.path)({
    d: "M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 3.25a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm0 1.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.25-.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z",
});
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "border-t border-ink-100 dark:border-ink-800 py-4 text-center text-xs text-ink-500" },
});
/** @type {__VLS_StyleScopedClasses['mt-auto']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-[var(--color-surface)]']} */ ;
/** @type {__VLS_StyleScopedClasses['border-t']} */ ;
/** @type {__VLS_StyleScopedClasses['border-ink-100']} */ ;
/** @type {__VLS_StyleScopedClasses['dark:border-ink-800']} */ ;
/** @type {__VLS_StyleScopedClasses['mx-auto']} */ ;
/** @type {__VLS_StyleScopedClasses['max-w-7xl']} */ ;
/** @type {__VLS_StyleScopedClasses['px-6']} */ ;
/** @type {__VLS_StyleScopedClasses['py-8']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
/** @type {__VLS_StyleScopedClasses['md:flex-row']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-between']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-6']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
/** @type {__VLS_StyleScopedClasses['w-30']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-6']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-basil-600']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-citrus-600']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-blueberry-600']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-eggplant-600']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-basil-600']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-citrus-600']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
/** @type {__VLS_StyleScopedClasses['text-ink-400']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-tomato-600']} */ ;
/** @type {__VLS_StyleScopedClasses['h-5']} */ ;
/** @type {__VLS_StyleScopedClasses['w-5']} */ ;
/** @type {__VLS_StyleScopedClasses['text-ink-400']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-blueberry-600']} */ ;
/** @type {__VLS_StyleScopedClasses['h-5']} */ ;
/** @type {__VLS_StyleScopedClasses['w-5']} */ ;
/** @type {__VLS_StyleScopedClasses['border-t']} */ ;
/** @type {__VLS_StyleScopedClasses['border-ink-100']} */ ;
/** @type {__VLS_StyleScopedClasses['dark:border-ink-800']} */ ;
/** @type {__VLS_StyleScopedClasses['py-4']} */ ;
/** @type {__VLS_StyleScopedClasses['text-center']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
/** @type {__VLS_StyleScopedClasses['text-ink-500']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup: () => ({
        footerLogo: footerLogo,
        hideLinks: hideLinks,
    }),
});
export default (await import('vue')).defineComponent({});
; /* PartiallyEnd: #4569/main.vue */
