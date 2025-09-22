import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { computed } from 'vue';
import headerLogo from '../assets/header-logo.png';
const route = useRoute();
const hideLinks = computed(() => {
    return ['/contact', '/demo'].includes(route.path);
});
const navOpen = ref(false);
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_elements;
let __VLS_components;
let __VLS_directives;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_elements.header, __VLS_elements.header)({
    id: "top",
    ...{ class: "flex items-center justify-start px-4 py-3 bg-gradient-to-r from-basil-100 to-citrus-100 shadow-[var(--shadow-elevated)]" },
});
__VLS_asFunctionalElement(__VLS_elements.button, __VLS_elements.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.navOpen = true;
            // @ts-ignore
            [navOpen,];
        } },
    ...{ class: "mr-3 flex flex-col justify-center gap-1.5 p-2 focus:outline-none" },
    'aria-label': "Open menu",
});
__VLS_asFunctionalElement(__VLS_elements.span, __VLS_elements.span)({
    ...{ class: "block h-1 w-6 bg-blueberry-600" },
});
__VLS_asFunctionalElement(__VLS_elements.span, __VLS_elements.span)({
    ...{ class: "block h-1 w-6 bg-blueberry-600" },
});
__VLS_asFunctionalElement(__VLS_elements.span, __VLS_elements.span)({
    ...{ class: "block h-1 w-6 bg-blueberry-600" },
});
__VLS_asFunctionalElement(__VLS_elements.img)({
    src: (__VLS_ctx.headerLogo),
    alt: "The Status",
    ...{ class: "w-28" },
});
// @ts-ignore
[headerLogo,];
const __VLS_0 = {}.transition;
/** @type {[typeof __VLS_components.Transition, typeof __VLS_components.transition, typeof __VLS_components.Transition, typeof __VLS_components.transition, ]} */ ;
// @ts-ignore
Transition;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    name: "fade",
}));
const __VLS_2 = __VLS_1({
    name: "fade",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_4 } = __VLS_3.slots;
if (__VLS_ctx.navOpen) {
    // @ts-ignore
    [navOpen,];
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        ...{ class: "fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-eggplant-100 via-basil-100 to-citrus-100 text-ink-900 dark:text-ink-100" },
    });
    __VLS_asFunctionalElement(__VLS_elements.button, __VLS_elements.button)({
        ...{ onClick: (...[$event]) => {
                if (!(__VLS_ctx.navOpen))
                    return;
                __VLS_ctx.navOpen = false;
                // @ts-ignore
                [navOpen,];
            } },
        ...{ class: "absolute top-4 right-4 text-4xl text-blueberry-600 focus:outline-none cursor-pointer" },
        'aria-label': "Close menu",
    });
    __VLS_asFunctionalElement(__VLS_elements.nav, __VLS_elements.nav)({
        ...{ class: "flex flex-col gap-8 text-2xl font-display text-ink-300" },
    });
    const __VLS_5 = {}.RouterLink;
    /** @type {[typeof __VLS_components.RouterLink, typeof __VLS_components.routerLink, typeof __VLS_components.RouterLink, typeof __VLS_components.routerLink, ]} */ ;
    // @ts-ignore
    RouterLink;
    // @ts-ignore
    const __VLS_6 = __VLS_asFunctionalComponent(__VLS_5, new __VLS_5({
        ...{ 'onClick': {} },
        to: "/",
        ...{ class: "hover:text-blueberry-600" },
    }));
    const __VLS_7 = __VLS_6({
        ...{ 'onClick': {} },
        to: "/",
        ...{ class: "hover:text-blueberry-600" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_6));
    let __VLS_9;
    let __VLS_10;
    const __VLS_11 = ({ click: {} },
        { onClick: (...[$event]) => {
                if (!(__VLS_ctx.navOpen))
                    return;
                __VLS_ctx.navOpen = false;
                // @ts-ignore
                [navOpen,];
            } });
    const { default: __VLS_12 } = __VLS_8.slots;
    var __VLS_8;
    if (!__VLS_ctx.hideLinks) {
        // @ts-ignore
        [hideLinks,];
        __VLS_asFunctionalElement(__VLS_elements.a, __VLS_elements.a)({
            ...{ onClick: (...[$event]) => {
                    if (!(__VLS_ctx.navOpen))
                        return;
                    if (!(!__VLS_ctx.hideLinks))
                        return;
                    __VLS_ctx.navOpen = false;
                    // @ts-ignore
                    [navOpen,];
                } },
            href: "#how-it-works",
            ...{ class: "hover:text-blueberry-600" },
        });
    }
    if (!__VLS_ctx.hideLinks) {
        // @ts-ignore
        [hideLinks,];
        __VLS_asFunctionalElement(__VLS_elements.a, __VLS_elements.a)({
            ...{ onClick: (...[$event]) => {
                    if (!(__VLS_ctx.navOpen))
                        return;
                    if (!(!__VLS_ctx.hideLinks))
                        return;
                    __VLS_ctx.navOpen = false;
                    // @ts-ignore
                    [navOpen,];
                } },
            href: "#faq",
            ...{ class: "hover:text-blueberry-600" },
        });
    }
    if (!__VLS_ctx.hideLinks) {
        // @ts-ignore
        [hideLinks,];
        __VLS_asFunctionalElement(__VLS_elements.a, __VLS_elements.a)({
            ...{ onClick: (...[$event]) => {
                    if (!(__VLS_ctx.navOpen))
                        return;
                    if (!(!__VLS_ctx.hideLinks))
                        return;
                    __VLS_ctx.navOpen = false;
                    // @ts-ignore
                    [navOpen,];
                } },
            href: "#about",
            ...{ class: "hover:text-blueberry-600" },
        });
    }
    const __VLS_13 = {}.RouterLink;
    /** @type {[typeof __VLS_components.RouterLink, typeof __VLS_components.routerLink, typeof __VLS_components.RouterLink, typeof __VLS_components.routerLink, ]} */ ;
    // @ts-ignore
    RouterLink;
    // @ts-ignore
    const __VLS_14 = __VLS_asFunctionalComponent(__VLS_13, new __VLS_13({
        ...{ 'onClick': {} },
        to: "/demo",
        ...{ class: "hover:text-blueberry-600" },
    }));
    const __VLS_15 = __VLS_14({
        ...{ 'onClick': {} },
        to: "/demo",
        ...{ class: "hover:text-blueberry-600" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_14));
    let __VLS_17;
    let __VLS_18;
    const __VLS_19 = ({ click: {} },
        { onClick: (...[$event]) => {
                if (!(__VLS_ctx.navOpen))
                    return;
                __VLS_ctx.navOpen = false;
                // @ts-ignore
                [navOpen,];
            } });
    const { default: __VLS_20 } = __VLS_16.slots;
    var __VLS_16;
    const __VLS_21 = {}.RouterLink;
    /** @type {[typeof __VLS_components.RouterLink, typeof __VLS_components.routerLink, typeof __VLS_components.RouterLink, typeof __VLS_components.routerLink, ]} */ ;
    // @ts-ignore
    RouterLink;
    // @ts-ignore
    const __VLS_22 = __VLS_asFunctionalComponent(__VLS_21, new __VLS_21({
        ...{ 'onClick': {} },
        to: "/contact",
        ...{ class: "hover:text-blueberry-600" },
    }));
    const __VLS_23 = __VLS_22({
        ...{ 'onClick': {} },
        to: "/contact",
        ...{ class: "hover:text-blueberry-600" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_22));
    let __VLS_25;
    let __VLS_26;
    const __VLS_27 = ({ click: {} },
        { onClick: (...[$event]) => {
                if (!(__VLS_ctx.navOpen))
                    return;
                __VLS_ctx.navOpen = false;
                // @ts-ignore
                [navOpen,];
            } });
    const { default: __VLS_28 } = __VLS_24.slots;
    var __VLS_24;
}
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-start']} */ ;
/** @type {__VLS_StyleScopedClasses['px-4']} */ ;
/** @type {__VLS_StyleScopedClasses['py-3']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-gradient-to-r']} */ ;
/** @type {__VLS_StyleScopedClasses['from-basil-100']} */ ;
/** @type {__VLS_StyleScopedClasses['to-citrus-100']} */ ;
/** @type {__VLS_StyleScopedClasses['shadow-[var(--shadow-elevated)]']} */ ;
/** @type {__VLS_StyleScopedClasses['mr-3']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-1.5']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['focus:outline-none']} */ ;
/** @type {__VLS_StyleScopedClasses['block']} */ ;
/** @type {__VLS_StyleScopedClasses['h-1']} */ ;
/** @type {__VLS_StyleScopedClasses['w-6']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-blueberry-600']} */ ;
/** @type {__VLS_StyleScopedClasses['block']} */ ;
/** @type {__VLS_StyleScopedClasses['h-1']} */ ;
/** @type {__VLS_StyleScopedClasses['w-6']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-blueberry-600']} */ ;
/** @type {__VLS_StyleScopedClasses['block']} */ ;
/** @type {__VLS_StyleScopedClasses['h-1']} */ ;
/** @type {__VLS_StyleScopedClasses['w-6']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-blueberry-600']} */ ;
/** @type {__VLS_StyleScopedClasses['w-28']} */ ;
/** @type {__VLS_StyleScopedClasses['fixed']} */ ;
/** @type {__VLS_StyleScopedClasses['inset-0']} */ ;
/** @type {__VLS_StyleScopedClasses['z-50']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-gradient-to-br']} */ ;
/** @type {__VLS_StyleScopedClasses['from-eggplant-100']} */ ;
/** @type {__VLS_StyleScopedClasses['via-basil-100']} */ ;
/** @type {__VLS_StyleScopedClasses['to-citrus-100']} */ ;
/** @type {__VLS_StyleScopedClasses['text-ink-900']} */ ;
/** @type {__VLS_StyleScopedClasses['dark:text-ink-100']} */ ;
/** @type {__VLS_StyleScopedClasses['absolute']} */ ;
/** @type {__VLS_StyleScopedClasses['top-4']} */ ;
/** @type {__VLS_StyleScopedClasses['right-4']} */ ;
/** @type {__VLS_StyleScopedClasses['text-4xl']} */ ;
/** @type {__VLS_StyleScopedClasses['text-blueberry-600']} */ ;
/** @type {__VLS_StyleScopedClasses['focus:outline-none']} */ ;
/** @type {__VLS_StyleScopedClasses['cursor-pointer']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-8']} */ ;
/** @type {__VLS_StyleScopedClasses['text-2xl']} */ ;
/** @type {__VLS_StyleScopedClasses['font-display']} */ ;
/** @type {__VLS_StyleScopedClasses['text-ink-300']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-blueberry-600']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-blueberry-600']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-blueberry-600']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-blueberry-600']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-blueberry-600']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:text-blueberry-600']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup: () => ({
        headerLogo: headerLogo,
        hideLinks: hideLinks,
        navOpen: navOpen,
    }),
});
export default (await import('vue')).defineComponent({});
; /* PartiallyEnd: #4569/main.vue */
