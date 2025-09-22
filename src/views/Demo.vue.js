import { ref, onMounted, onUnmounted } from 'vue';
// Example orders cycling through statuses
const orders = ref([
    { name: 'Athena L.', statuses: ['Received', 'Preparing', 'Ready'], current: 0 },
    { name: 'Marcus T.', statuses: ['Received', 'Preparing', 'Ready'], current: 1 },
    { name: 'Sofia R.', statuses: ['Received', 'Preparing', 'Ready'], current: 2 },
]);
// Map statuses to brand colors
const statusColors = {
    Received: 'bg-blueberry-500',
    Preparing: 'bg-citrus-500',
    Ready: 'bg-basil-500',
};
// Live clock state
const now = ref(new Date());
let statusTimer;
let clockTimer;
onMounted(() => {
    statusTimer = setInterval(() => {
        orders.value = orders.value.map(order => {
            const next = (order.current + 1) % order.statuses.length;
            return { ...order, current: next };
        });
    }, 3000);
    clockTimer = setInterval(() => {
        now.value = new Date();
    }, 1000);
});
onUnmounted(() => {
    clearInterval(statusTimer);
    clearInterval(clockTimer);
});
// Simple time/date formatters
const timeString = () => now.value.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
const dateString = () => now.value.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_elements;
let __VLS_components;
let __VLS_directives;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_elements.section, __VLS_elements.section)({
    ...{ class: "relative min-h-screen bg-ink-900 text-white flex flex-col items-center justify-center px-6 py-12" },
});
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "absolute top-4 right-4 text-right select-none" },
});
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "text-sm text-ink-400" },
});
(__VLS_ctx.dateString());
// @ts-ignore
[dateString,];
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "text-2xl text-ink-300 font-semibold tracking-wider drop-shadow-md" },
});
(__VLS_ctx.timeString());
// @ts-ignore
[timeString,];
__VLS_asFunctionalElement(__VLS_elements.h1, __VLS_elements.h1)({
    ...{ class: "font-display text-4xl md:text-6xl font-bold mb-12 text-brand drop-shadow-lg" },
});
for (const [order] of __VLS_getVForSourceType((__VLS_ctx.orders))) {
    // @ts-ignore
    [orders,];
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        key: (order.name),
        ...{ class: "w-full max-w-3xl flex items-center justify-between rounded-lg bg-ink-800 mb-5 shadow-lg p-6" },
    });
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({});
    __VLS_asFunctionalElement(__VLS_elements.p, __VLS_elements.p)({
        ...{ class: "text-ink-300 font-semibold text-xl" },
    });
    (order.name);
    __VLS_asFunctionalElement(__VLS_elements.p, __VLS_elements.p)({
        ...{ class: "text-sm text-ink-400" },
    });
    __VLS_asFunctionalElement(__VLS_elements.span, __VLS_elements.span)({
        ...{ class: "inline-block rounded-full px-6 py-2 font-semibold text-white text-lg transition-all duration-700 ease-in-out" },
        ...{ class: (__VLS_ctx.statusColors[order.statuses[order.current]]) },
    });
    // @ts-ignore
    [statusColors,];
    (order.statuses[order.current]);
}
/** @type {__VLS_StyleScopedClasses['relative']} */ ;
/** @type {__VLS_StyleScopedClasses['min-h-screen']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-ink-900']} */ ;
/** @type {__VLS_StyleScopedClasses['text-white']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
/** @type {__VLS_StyleScopedClasses['px-6']} */ ;
/** @type {__VLS_StyleScopedClasses['py-12']} */ ;
/** @type {__VLS_StyleScopedClasses['absolute']} */ ;
/** @type {__VLS_StyleScopedClasses['top-4']} */ ;
/** @type {__VLS_StyleScopedClasses['right-4']} */ ;
/** @type {__VLS_StyleScopedClasses['text-right']} */ ;
/** @type {__VLS_StyleScopedClasses['select-none']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['text-ink-400']} */ ;
/** @type {__VLS_StyleScopedClasses['text-2xl']} */ ;
/** @type {__VLS_StyleScopedClasses['text-ink-300']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['tracking-wider']} */ ;
/** @type {__VLS_StyleScopedClasses['drop-shadow-md']} */ ;
/** @type {__VLS_StyleScopedClasses['font-display']} */ ;
/** @type {__VLS_StyleScopedClasses['text-4xl']} */ ;
/** @type {__VLS_StyleScopedClasses['md:text-6xl']} */ ;
/** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-12']} */ ;
/** @type {__VLS_StyleScopedClasses['text-brand']} */ ;
/** @type {__VLS_StyleScopedClasses['drop-shadow-lg']} */ ;
/** @type {__VLS_StyleScopedClasses['w-full']} */ ;
/** @type {__VLS_StyleScopedClasses['max-w-3xl']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-between']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded-lg']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-ink-800']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-5']} */ ;
/** @type {__VLS_StyleScopedClasses['shadow-lg']} */ ;
/** @type {__VLS_StyleScopedClasses['p-6']} */ ;
/** @type {__VLS_StyleScopedClasses['text-ink-300']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xl']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['text-ink-400']} */ ;
/** @type {__VLS_StyleScopedClasses['inline-block']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
/** @type {__VLS_StyleScopedClasses['px-6']} */ ;
/** @type {__VLS_StyleScopedClasses['py-2']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['text-white']} */ ;
/** @type {__VLS_StyleScopedClasses['text-lg']} */ ;
/** @type {__VLS_StyleScopedClasses['transition-all']} */ ;
/** @type {__VLS_StyleScopedClasses['duration-700']} */ ;
/** @type {__VLS_StyleScopedClasses['ease-in-out']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup: () => ({
        orders: orders,
        statusColors: statusColors,
        timeString: timeString,
        dateString: dateString,
    }),
});
export default (await import('vue')).defineComponent({});
; /* PartiallyEnd: #4569/main.vue */
