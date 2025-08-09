import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/components/layout/Layout.vue'

const routes = [
    {
        path: '/login',
        name: 'Login',
        component: () => import('@/views/login/index.vue'),
        meta: { title: '登录', requiresAuth: false }
    },
    {
        path: '/',
        redirect: '/profile'
    },
    {
        path: '/profile',
        component: Layout,
        meta: { requiresAuth: true },
        children: [
            {
                path: '',
                name: 'Profile',
                component: () => import('@/views/dashboard/index.vue'),
                meta: { title: '研究生画像', icon: 'Avatar', requiresAuth: true, requiresRole: ['student', 'admin'] }
            }
        ]
    },

    {
        path: '/development',
        component: Layout,
        meta: { requiresAuth: true },
        children: [
            {
                path: '',
                name: 'Development',
                component: () => import('@/views/development/index.vue'),
                meta: { title: '资源规划中心', icon: 'LocationInformation', requiresAuth: true, requiresRole: ['student', 'admin'] }
            }
        ]
    },
    {
        path: '/mental-health',
        component: Layout,
        meta: { requiresAuth: true },
        children: [
            {
                path: '',
                name: 'MentalHealth',
                component: () => import('@/views/mental-health/index.vue'),
                meta: { title: '心理健康护航', icon: 'MagicStick', requiresAuth: true, requiresRole: ['student', 'admin'] }
            }
        ]
    },
    {
        path: '/management',
        component: Layout,
        meta: { requiresAuth: true },
        children: [
            {
                path: '',
                name: 'Achievement',
                component: () => import('@/views/management/index.vue'),
                meta: { title: '数据管理中心', icon: 'Medal', requiresAuth: true, requiresRole: ['admin', 'data'] }
            }
        ]
    },
    {
        path: '/admin',
        component: Layout,
        meta: { requiresAuth: true },
        children: [
            {
                path: '',
                name: 'Admin',
                component: () => import('@/views/admin/index.vue'),
                meta: { title: '群体画像分析', icon: 'Management', requiresAuth: true, requiresRole: ['admin'] }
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

// 路由守卫
router.beforeEach((to, from, next) => {
    // 检查路由是否需要认证
    if (to.meta.requiresAuth) {
        // 检查用户是否已登录
        const userInfo = localStorage.getItem('userInfo')
        if (userInfo) {
            try {
                const user = JSON.parse(userInfo)
                const userRole = user.role
                
                // 检查角色权限
                if (to.meta.requiresRole && !to.meta.requiresRole.includes(userRole)) {
                    // 用户没有权限访问此页面
                    if (userRole === 'data') {
                        // data用户重定向到数据管理中心
                        next('/achievement')
                    } else {
                        // 其他用户重定向到研究生画像
                        next('/profile')
                    }
                    return
                }
                
                // 用户已登录且有权限，允许访问
                next()
            } catch (error) {
                console.error('解析用户信息失败:', error)
                next('/login')
            }
        } else {
            // 用户未登录，重定向到登录页面
            next('/login')
        }
    } else {
        // 不需要认证的路由，直接允许访问
        next()
    }
})

export default router