import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/components/layout/Layout.vue'

const routes = [
    {
        path: '/',
        component: Layout,
        redirect: '/dashboard',
        children: [
            {
                path: 'dashboard',
                name: 'Dashboard',
                component: () => import('@/views/dashboard/index.vue'),
                meta: { title: '总览', icon: 'DataBoard' }
            }
        ]
    },
    {
        path: '/profile',
        component: Layout,
        children: [
            {
                path: '',
                name: 'Profile',
                component: () => import('@/views/dashboard/index.vue'),
                meta: { title: '研究生画像', icon: 'Avatar' }
            }
        ]
    },
    {
        path: '/development',
        component: Layout,
        children: [
            {
                path: '',
                name: 'Development',
                component: () => import('@/views/development/index.vue'),
                meta: { title: '资源规划中心', icon: 'LocationInformation' }
            }
        ]
    },
    {
        path: '/mental-health',
        component: Layout,
        children: [
            {
                path: '',
                name: 'MentalHealth',
                component: () => import('@/views/mental-health/index.vue'),
                meta: { title: '心理健康护航', icon: 'MagicStick' }
            }
        ]
    },
    {
        path: '/achievement',
        component: Layout,
        children: [
            {
                path: '',
                name: 'Achievement',
                component: () => import('@/views/achievement/index.vue'),
                meta: { title: '成就勋章社区', icon: 'Medal' }
            }
        ]
    },
    {
        path: '/admin',
        component: Layout,
        children: [
            {
                path: '',
                name: 'Admin',
                component: () => import('@/views/admin/index.vue'),
                meta: { title: '群体画像分析', icon: 'Management' }
            }
        ]
    },
    // 404页面
    {
        path: '/:catchAll(.*)',
        redirect: '/'
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router