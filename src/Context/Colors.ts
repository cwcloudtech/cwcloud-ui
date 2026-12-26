import type { ApiObject } from "../types";
// Design tokens shared with cwclock & cwcloud-website:
// slate neutrals, CWCloud navy/sky brand blues, soft surfaces and borders.
const colors: ApiObject = {
    sideBackground: {
        light: '#ffffff',
        dark: '#111a2b'
    },
    navbar : {
        light: "rgba(255, 255, 255, 0.85)",
        dark: "rgba(17, 26, 43, 0.85)"
    },
    dashboardEnvs: {
        dark: "#1b2538",
        light: '#f1f5f9'
    },
    mainBackground: {
        light: '#f8fafc',
        dark: '#0b1220'
    },
    secondBackground: {
        light: '#ffffff',
        dark: '#141d2e'
    },
    formBackground: {
        light: '#f1f5f9',
        dark: '#141d2e'
    },
    link:{
        light: '#0a6eb4',
        dark: '#38bdf8'
    },
    mainTitle:{
        light: '#0b2e4f',
        dark: '#f1f5f9'
    },
    mainText:{
        light: '#0f172a',
        dark: '#f1f5f9'
    },
    secondText:{
        light: '#64748b',
        dark: '#94a3b8'
    },
    menuText:{
        light: '#334155',
        dark: '#cbd5e1'
    },
    blue:{
        light: '#0a6eb4',
        dark: '#38bdf8'
    },
    blueHover:{
        light: '#b91c1c',
        dark: '#f87171'
    },
    blueText: {
        light: '#334155',
        dark: '#cbd5e1'
    },
    border: {
        light: '#e2e8f0',
        dark: '#2a3750'
    },
    textAreaBorder: {
        light: '#cbd5e1',
        dark: '#3b4a66'
    },
    opacity: {
        light: '1.0',
        dark: '0.15'
    },
    gridBorder: {
        light: '#e2e8f0',
        dark: '#2a3750'
    },
    title: {
        light: '#0f172a',
        dark: '#f1f5f9'
    },
    smallTitle: {
        light: '#475569',
        dark: '#94a3b8'
    },
    bottomShaddow: {
        light: '#e2e8f0',
        dark: '#2a3750'
    },
    spinload: {
        light: 'rgba(255, 255, 255, 0.8)',
        dark: 'rgba(11, 18, 32, 0.8)'
    },
    avatarBorder: {
        light: '#e2e8f0',
        dark: '#2a3750'
    },
    ticketUser: {
        light: '#e0f2fe',
        dark: '#0c3a5c'
    },
    ticketAdmin: {
        light: '#ffffff',
        dark: '#1b2538'
    },
    stripe: {
        light: '#0f172a',
        dark: '#f1f5f9'
    },
    stripeIcon: {
        light: '#94a3b8',
        dark: '#38bdf8'
    },
    userCard: {
        light: "#ffffff",
        dark: "#141d2e"
    },
    shadow: {
        light: "0 1px 2px rgba(15, 23, 42, 0.06)",
        dark: "0 1px 2px rgba(0, 0, 0, 0.4)"
    },
    menuitem: {
        light: '#ffffff',
        dark: '#141d2e'
    },
    FaUserAdmin:{
        light: '#0a6eb4',
        dark: '#38bdf8'
    },
    // Chat / support message bubbles
    bubbleUser: {
        light: '#e0f2fe',
        dark: '#0c3a5c'
    },
    bubbleUserText: {
        light: '#0b2e4f',
        dark: '#e0f2fe'
    },
    bubbleAssistant: {
        light: '#ffffff',
        dark: '#141d2e'
    },
    bubbleAssistantText: {
        light: '#0f172a',
        dark: '#f1f5f9'
    },
    codeBackground: {
        light: '#f1f5f9',
        dark: '#0b1220'
    }
}
export default colors;
