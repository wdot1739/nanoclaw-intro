export interface Bot {
  id: string
  name: string
  emoji: string
  tagline: string
  taglineEn: string
  description: string
  descriptionEn: string
  icon: string
  category: string
  features: string[]
  featuresEn: string[]
  color: string
}

export const bots: Bot[] = [
  {
    id: 'andy',
    name: 'Andy',
    emoji: '🤖',
    tagline: '당신만의 AI 비서, 무엇이든 물어보세요',
    taglineEn: 'Your Personal AI Assistant',
    description:
      'Andy는 NanoClaw의 대표 봇으로, 텔레그램 채팅에서 자연스러운 대화를 통해 질문 답변, 일정 관리, 웹 검색까지 모든 것을 처리하는 만능 AI 비서입니다.',
    descriptionEn:
      'Andy is the flagship NanoClaw bot — a versatile personal assistant that lives in your Telegram chats. From answering questions to managing tasks, Andy handles it all with natural conversation.',
    icon: 'Bot',
    category: 'Personal Assistant',
    features: [
      '자연스러운 한국어 대화',
      '일정 및 리마인더 관리',
      '실시간 웹 검색',
      '그룹 채팅 통합',
      '맞춤형 성격 설정',
    ],
    featuresEn: [
      'Natural language conversation',
      'Task and reminder management',
      'Real-time web search',
      'Group chat integration',
      'Customizable personality',
    ],
    color: '#6366F1',
  },
  {
    id: 'chronos',
    name: 'Chronos',
    emoji: '⏰',
    tagline: '스마트 스케줄링으로 하루를 완벽하게',
    taglineEn: 'Smart Scheduling & Reminders',
    description:
      'Chronos는 지능형 일정 관리와 반복 리마인더로 바쁜 일상을 체계적으로 정리해줍니다. 중요한 약속이나 마감일을 절대 놓치지 마세요.',
    descriptionEn:
      'Chronos keeps your life on track with intelligent scheduling, recurring reminders, and calendar integration. Never miss a deadline or appointment again.',
    icon: 'Clock',
    category: 'Scheduler',
    features: [
      '반복 일정 자동 설정',
      '시간대 인식 리마인더',
      '캘린더 동기화',
      '매일 아침 브리핑',
      '자연어 일정 등록',
    ],
    featuresEn: [
      'Recurring task scheduling',
      'Timezone-aware reminders',
      'Calendar sync',
      'Daily briefings',
      'Natural language scheduling',
    ],
    color: '#F59E0B',
  },
  {
    id: 'scout',
    name: 'Scout',
    emoji: '🔍',
    tagline: '깊이 있는 리서치, 즉시 요약',
    taglineEn: 'Deep Research on Demand',
    description:
      'Scout는 어떤 주제든 심층 조사하여 출처가 명확한 요약 리포트를 채팅으로 바로 전달합니다. 시장 분석부터 학술 자료까지 모두 가능합니다.',
    descriptionEn:
      'Scout digs into any topic you throw at it — from market research to academic papers. Get concise, sourced summaries delivered straight to your chat.',
    icon: 'Search',
    category: 'Researcher',
    features: [
      '웹 검색 및 자동 요약',
      '출처 명시 리포트',
      '다단계 리서치 워크플로우',
      'PDF 및 문서 분석',
      '실시간 팩트체크',
    ],
    featuresEn: [
      'Web search and summarization',
      'Source citation',
      'Multi-step research workflows',
      'PDF and document analysis',
      'Real-time fact checking',
    ],
    color: '#10B981',
  },
  {
    id: 'forge',
    name: 'Forge',
    emoji: '🔧',
    tagline: '코드 리뷰부터 디버깅까지, 개발 파트너',
    taglineEn: 'Your Coding Companion',
    description:
      'Forge는 텔레그램 안에서 코드 작성, 리뷰, 디버깅을 도와주는 개발자의 든든한 파트너입니다. 코드를 붙여넣거나 원하는 기능을 설명하면 바로 결과물을 받아보세요.',
    descriptionEn:
      'Forge writes, reviews, and debugs code right inside Telegram. Paste a snippet or describe what you need — Forge delivers production-ready code.',
    icon: 'Code',
    category: 'Coder',
    features: [
      '코드 생성 및 리뷰',
      '버그 탐지 및 수정 제안',
      '다중 프로그래밍 언어 지원',
      'Git 연동',
      '코드 설명 및 리팩토링',
    ],
    featuresEn: [
      'Code generation and review',
      'Bug detection and fixes',
      'Multi-language support',
      'Git integration',
      'Code explanation and refactoring',
    ],
    color: '#8B5CF6',
  },
  {
    id: 'pulse',
    name: 'Pulse',
    emoji: '📰',
    tagline: '관심 뉴스를 실시간으로, 놓치는 것 없이',
    taglineEn: 'Real-Time News & Alerts',
    description:
      'Pulse는 관심 있는 주제를 모니터링하고 맞춤 뉴스 다이제스트를 전달합니다. 키워드 알림을 설정하고 중요한 소식을 가장 먼저 받아보세요.',
    descriptionEn:
      'Pulse monitors the topics you care about and delivers curated news digests. Set up keyword alerts and never be out of the loop.',
    icon: 'Newspaper',
    category: 'News Bot',
    features: [
      '맞춤 주제 모니터링',
      '속보 알림',
      '매일 뉴스 다이제스트',
      '감성 분석 리포트',
      '키워드 기반 알림 설정',
    ],
    featuresEn: [
      'Custom topic monitoring',
      'Breaking news alerts',
      'Daily news digests',
      'Sentiment analysis',
      'Keyword-based alert setup',
    ],
    color: '#EF4444',
  },
]
