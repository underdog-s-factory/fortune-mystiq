'use client'

import { motion } from 'framer-motion'
import { Link } from '@/i18n/navigation'
import { ArrowLeft, ExternalLink } from 'lucide-react'

export default function DocsPage() {
  const endpoints = [
    {
      method: 'POST',
      path: '/api/divination/tarot',
      name: '塔罗牌占卜',
      description: '进行塔罗牌占卜，支持多种牌阵',
      params: ['question', 'spreadType', 'name', 'birthDate']
    },
    {
      method: 'POST',
      path: '/api/divination/bazi',
      name: '生辰八字分析',
      description: '根据出生日期和时间进行八字分析',
      params: ['birthDate', 'birthTime', 'gender', 'name', 'question']
    },
    {
      method: 'POST',
      path: '/api/divination/yijing',
      name: '周易占卜',
      description: '进行周易占卜，支持时间起卦和数字起卦',
      params: ['question', 'method', 'numbers']
    },
    {
      method: 'POST',
      path: '/api/divination/astrology',
      name: '星座运势分析',
      description: '根据出生日期进行星座运势分析',
      params: ['birthDate', 'name', 'question']
    }
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4 py-20">
      <div className="container mx-auto max-w-6xl">
        <Link href="/">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2 text-white/40 hover:text-white transition-colors mb-12 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm">返回首页</span>
          </motion.button>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-16">
            <h1 className="text-5xl font-bold text-white mb-4">API 文档</h1>
            <p className="text-white/60 text-lg">Mystiq 占卜 API 完整文档</p>
          </div>

          {/* OpenAPI 链接 */}
          <div className="mb-12 p-6 bg-white/[0.03] border border-white/[0.08] rounded-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white mb-2">OpenAPI 规范</h2>
                <p className="text-white/60">查看完整的 OpenAPI 3.0 规范</p>
              </div>
              <a
                href="/openapi.json"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                <span>查看 OpenAPI</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* API 端点列表 */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">API 端点</h2>
            
            {endpoints.map((endpoint, index) => (
              <motion.div
                key={endpoint.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-white/[0.03] border border-white/[0.08] rounded-2xl hover:bg-white/[0.05] transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <span className={`px-3 py-1 rounded text-sm font-mono font-bold ${
                        endpoint.method === 'POST' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                      }`}>
                        {endpoint.method}
                      </span>
                      <code className="text-white/80 font-mono">{endpoint.path}</code>
                    </div>
                    <h3 className="text-lg font-semibold text-white">{endpoint.name}</h3>
                    <p className="text-white/60 text-sm mt-1">{endpoint.description}</p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/[0.08]">
                  <p className="text-sm text-white/60 mb-2">参数：</p>
                  <div className="flex flex-wrap gap-2">
                    {endpoint.params.map(param => (
                      <span
                        key={param}
                        className="px-2 py-1 bg-white/[0.05] border border-white/[0.1] rounded text-xs text-white/70 font-mono"
                      >
                        {param}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 使用示例 */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-6">使用示例</h2>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="p-6 bg-white/[0.03] border border-white/[0.08] rounded-2xl"
            >
              <h3 className="text-lg font-semibold text-white mb-4">塔罗牌占卜</h3>
              <pre className="bg-black/50 p-4 rounded overflow-x-auto text-sm text-green-400 font-mono">
{`curl -X POST http://localhost:3000/api/divination/tarot \\
  -H "Content-Type: application/json" \\
  -d '{
    "question": "我的事业发展如何？",
    "spreadType": "threeCard",
    "name": "张三"
  }'`}
              </pre>
            </motion.div>
          </div>

          {/* 响应格式 */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-white mb-6">响应格式</h2>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="p-6 bg-white/[0.03] border border-white/[0.08] rounded-2xl"
            >
              <h3 className="text-lg font-semibold text-white mb-4">成功响应</h3>
              <pre className="bg-black/50 p-4 rounded overflow-x-auto text-sm text-blue-400 font-mono">
{`{
  "success": true,
  "data": {
    // 占卜结果数据
  }
}`}
              </pre>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="p-6 bg-white/[0.03] border border-white/[0.08] rounded-2xl mt-4"
            >
              <h3 className="text-lg font-semibold text-white mb-4">错误响应</h3>
              <pre className="bg-black/50 p-4 rounded overflow-x-auto text-sm text-red-400 font-mono">
{`{
  "success": false,
  "error": {
    "message": "错误信息"
  }
}`}
              </pre>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
