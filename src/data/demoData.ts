import type {
  ApplicationRecord,
  AuditLog,
  CitizenProfile,
  NewsItem,
  NotificationItem,
  SecurityModule,
  Service
} from '../types/domain';

export const demoProfile: CitizenProfile = {
  id: 'u-1001',
  fullName: 'Марина Аурелийская',
  email: 'citizen.demo@aurelia.example',
  phone: '+999 100 200 30 40',
  citizenId: 'AUR-2040-1188',
  roles: ['citizen', 'verified_citizen'],
  verificationStatus: 'verified'
};

export const serviceCategories = [
  'Документы и удостоверения',
  'Налоги и финансы',
  'Здравоохранение',
  'Образование',
  'Транспорт',
  'Бизнес и лицензии',
  'Жилье и недвижимость',
  'Социальная помощь',
  'Судебные и юридические услуги',
  'Иммиграция и гражданство'
];

export const services: Service[] = [
  {
    id: 'passport-renewal',
    category: 'Документы и удостоверения',
    title: 'Продление паспорта гражданина',
    description: 'Подача заявления на обновление паспорта Республики Аурелия.',
    processingTime: '7 рабочих дней',
    cost: '20 aurels',
    accessLevel: 'verified',
    documents: ['Действующий паспорт', 'Цифровая фотография', 'Подтверждение адреса']
  },
  {
    id: 'tax-certificate',
    category: 'Налоги и финансы',
    title: 'Справка об отсутствии задолженности',
    description: 'Получение налоговой справки для граждан и предпринимателей.',
    processingTime: '1 рабочий день',
    cost: 'Бесплатно',
    accessLevel: 'authenticated',
    documents: ['ID гражданина']
  },
  {
    id: 'medical-appointment',
    category: 'Здравоохранение',
    title: 'Запись в государственную клинику',
    description: 'Выбор клиники, специалиста и удобного времени приема.',
    processingTime: 'Мгновенно',
    cost: 'Бесплатно',
    accessLevel: 'authenticated',
    documents: ['Медицинский номер']
  },
  {
    id: 'student-grant',
    category: 'Образование',
    title: 'Заявка на образовательный грант',
    description: 'Подача документов для участия в национальной грантовой программе.',
    processingTime: '15 рабочих дней',
    cost: 'Бесплатно',
    accessLevel: 'verified',
    documents: ['Аттестат', 'Письмо из учебного заведения']
  },
  {
    id: 'vehicle-registration',
    category: 'Транспорт',
    title: 'Регистрация транспортного средства',
    description: 'Регистрация нового или подержанного автомобиля.',
    processingTime: '3 рабочих дня',
    cost: '35 aurels',
    accessLevel: 'verified',
    documents: ['Договор покупки', 'Страховой полис']
  },
  {
    id: 'business-license',
    category: 'Бизнес и лицензии',
    title: 'Лицензия малого бизнеса',
    description: 'Оформление базовой лицензии для деятельности в Аурелии.',
    processingTime: '10 рабочих дней',
    cost: '50 aurels',
    accessLevel: 'verified',
    documents: ['Учредительные сведения', 'Адрес деятельности']
  },
  {
    id: 'property-extract',
    category: 'Жилье и недвижимость',
    title: 'Выписка по объекту недвижимости',
    description: 'Получение сведений из государственного реестра имущества.',
    processingTime: '2 рабочих дня',
    cost: '10 aurels',
    accessLevel: 'authenticated',
    documents: ['Кадастровый номер']
  },
  {
    id: 'family-support',
    category: 'Социальная помощь',
    title: 'Социальная поддержка семьи',
    description: 'Заявление на льготы и адресную помощь.',
    processingTime: '12 рабочих дней',
    cost: 'Бесплатно',
    accessLevel: 'verified',
    documents: ['Сведения о доходах', 'Состав семьи']
  },
  {
    id: 'legal-aid',
    category: 'Судебные и юридические услуги',
    title: 'Запрос бесплатной юридической консультации',
    description: 'Направление обращения в государственную службу правовой помощи.',
    processingTime: '5 рабочих дней',
    cost: 'Бесплатно',
    accessLevel: 'authenticated',
    documents: ['Описание ситуации']
  },
  {
    id: 'residence-permit',
    category: 'Иммиграция и гражданство',
    title: 'Продление вида на жительство',
    description: 'Демо-заявка для иностранных резидентов Республики Аурелия.',
    processingTime: '20 рабочих дней',
    cost: '75 aurels',
    accessLevel: 'verified',
    documents: ['Действующее разрешение', 'Подтверждение дохода']
  }
];

export const applications: ApplicationRecord[] = [
  {
    id: 'AG-2026-00118',
    serviceId: 'passport-renewal',
    serviceTitle: 'Продление паспорта гражданина',
    submittedAt: '2026-06-17',
    status: 'На рассмотрении',
    history: ['Создан черновик', 'Отправлено', 'Назначен ответственный специалист']
  },
  {
    id: 'AG-2026-00103',
    serviceId: 'tax-certificate',
    serviceTitle: 'Справка об отсутствии задолженности',
    submittedAt: '2026-06-10',
    status: 'Завершено',
    history: ['Отправлено', 'Проверка завершена', 'Документ доступен']
  },
  {
    id: 'AG-2026-00094',
    serviceId: 'family-support',
    serviceTitle: 'Социальная поддержка семьи',
    submittedAt: '2026-05-28',
    status: 'Требуются дополнительные документы',
    history: ['Отправлено', 'Проверка документов', 'Запрошено уточнение доходов']
  }
];

export const notifications: NotificationItem[] = [
  {
    id: 'n-1',
    type: 'security',
    title: 'Подтвердите активную сессию',
    body: 'Вход выполнен с нового устройства. Проверьте список активных сессий.',
    createdAt: '2026-06-27 09:20'
  },
  {
    id: 'n-2',
    type: 'application',
    title: 'Заявление AG-2026-00118 принято',
    body: 'Документы прошли первичную проверку и переданы специалисту.',
    createdAt: '2026-06-18 14:05'
  },
  {
    id: 'n-3',
    type: 'government',
    title: 'Плановые работы портала',
    body: 'В ночь на 30 июня возможны краткие перерывы в работе демо-сервисов.',
    createdAt: '2026-06-25 18:00'
  }
];

export const news: NewsItem[] = [
  {
    id: 'digital-id',
    title: 'Запущена программа цифрового удостоверения',
    category: 'Цифровые услуги',
    agency: 'Министерство гражданских сервисов',
    publishedAt: '2026-06-21',
    tags: ['документы', 'цифровой ID'],
    summary: 'Граждане смогут подтверждать личность в демо-сервисах без бумажных справок.',
    body: 'Программа цифрового удостоверения Республики Аурелия упрощает доступ к государственным услугам и усиливает контроль согласий на обработку данных.'
  },
  {
    id: 'clinic-network',
    title: 'Расширена сеть государственных клиник',
    category: 'Здравоохранение',
    agency: 'Министерство здоровья',
    publishedAt: '2026-06-16',
    tags: ['медицина', 'запись'],
    summary: 'В портал добавлены новые клиники и электронная очередь.',
    body: 'Новый расписательный модуль помогает гражданам выбирать доступные приемы и получать напоминания о визите.'
  },
  {
    id: 'business-week',
    title: 'Неделя поддержки малого бизнеса',
    category: 'Бизнес',
    agency: 'Агентство развития предпринимательства',
    publishedAt: '2026-06-12',
    tags: ['бизнес', 'лицензии'],
    summary: 'Предприниматели могут получить консультации по лицензированию и налогам.',
    body: 'В рамках программы доступны обучающие материалы, консультации и упрощенная подача заявлений.'
  }
];

export const auditLogs: AuditLog[] = [
  { id: 'a-1', actor: 'security_auditor', action: 'Запустил проверку SBOM', createdAt: '2026-06-27 10:30', risk: 'Low' },
  { id: 'a-2', actor: 'admin', action: 'Изменил статус заявления AG-2026-00118', createdAt: '2026-06-26 15:44', risk: 'Medium' },
  { id: 'a-3', actor: 'system', action: 'Заблокировал серию неуспешных входов', createdAt: '2026-06-25 22:12', risk: 'High' }
];

export const securityModules: SecurityModule[] = [
  {
    id: 'mcp-tool-poisoning',
    title: 'MCP Tool Poisoning Audit',
    description: 'Аудит описаний MCP-серверов, разрешений и скрытых инструкций в metadata.',
    status: 'Готов',
    lastRun: '2026-06-27 11:00',
    issues: 2,
    checks: ['Список серверов', 'Подозрительные описания', 'Неожиданные разрешения', 'Скрытые инструкции'],
    findings: [
      { id: 'mtp-1', severity: 'Medium', title: 'Найдено широкое разрешение инструмента', recommendation: 'Ограничить scope и добавить ручное подтверждение.' },
      { id: 'mtp-2', severity: 'Low', title: 'Нет владельца у одного сервера', recommendation: 'Назначить ответственного владельца интеграции.' }
    ]
  },
  {
    id: 'sbom-supply-chain',
    title: 'SBOM Supply Chain Analysis',
    description: 'Демо-анализ CycloneDX/SPDX, лицензий, устаревших пакетов и mock-CVE.',
    status: 'Требует внимания',
    lastRun: '2026-06-27 10:30',
    issues: 4,
    checks: ['CycloneDX', 'SPDX', 'Устаревшие пакеты', 'Лицензии', 'Mock-CVE'],
    findings: [
      { id: 'sbom-1', severity: 'High', title: 'Пакет требует обновления', recommendation: 'Планово обновить до поддерживаемой версии и прогнать regression tests.' },
      { id: 'sbom-2', severity: 'Medium', title: 'Лицензия требует проверки', recommendation: 'Передать компонент на юридическую оценку.' }
    ]
  },
  {
    id: 'terraform-security',
    title: 'Terraform Security Audit',
    description: 'Проверки публичных bucket, сетевых правил, шифрования, логирования и IAM.',
    status: 'Готов',
    lastRun: '2026-06-26 16:20',
    issues: 3,
    checks: ['Публичные bucket', 'Security groups', 'Шифрование', 'Логирование', 'IAM'],
    findings: [
      { id: 'tf-1', severity: 'Critical', title: 'Сетевое правило слишком широкое', recommendation: 'Ограничить источники и протоколы по принципу минимальных прав.' }
    ]
  },
  {
    id: 'kube-bench',
    title: 'Kubernetes kube-bench',
    description: 'Имитация CIS benchmark: Passed, Failed, Warning и remediation.',
    status: 'Плановая проверка',
    lastRun: '2026-06-25 08:00',
    issues: 1,
    checks: ['API server', 'Scheduler', 'Controller manager', 'etcd', 'Node'],
    findings: [{ id: 'kb-1', severity: 'Medium', title: 'Есть предупреждение CIS', recommendation: 'Проверить конфигурацию компонента в maintenance window.' }]
  },
  {
    id: 'kubernetes-rbac',
    title: 'Kubernetes RBAC Audit',
    description: 'Поиск избыточных ClusterRoleBinding, wildcard permissions и доступа к secrets.',
    status: 'Готов',
    lastRun: '2026-06-24 13:10',
    issues: 2,
    checks: ['cluster-admin', 'wildcard verbs', 'secrets', 'service accounts', 'unused roles'],
    findings: [{ id: 'kr-1', severity: 'High', title: 'Избыточная роль service account', recommendation: 'Разделить права по namespace и удалить wildcard.' }]
  },
  {
    id: 'kubernetes-rbac-escalation',
    title: 'Kubernetes RBAC Privilege Escalation Audit',
    description: 'Защитная оценка рисков эскалации привилегий без инструкций эксплуатации.',
    status: 'Готов',
    lastRun: '2026-06-24 12:30',
    issues: 2,
    checks: ['privileged pods', 'rolebindings', 'impersonate', 'secrets', 'wildcards'],
    findings: [{ id: 'kre-1', severity: 'High', title: 'Риск управления rolebindings', recommendation: 'Ограничить изменение ролей доверенным администраторам.' }]
  },
  {
    id: 'api-gateway-logs',
    title: 'API Gateway Log Analysis',
    description: 'Обнаружение всплесков 401/403/429/5xx и возможного credential stuffing.',
    status: 'Готов',
    lastRun: '2026-06-27 09:45',
    issues: 5,
    checks: ['Частота запросов', '401/403/429', '5xx', 'user-agent', 'sensitive endpoints'],
    findings: [{ id: 'api-1', severity: 'Medium', title: 'Всплеск отказов авторизации', recommendation: 'Усилить rate limit и уведомить SOC.' }]
  },
  {
    id: 'web-server-intrusion',
    title: 'Web Server Intrusion Log Analysis',
    description: 'Безопасная классификация признаков сканирования, brute force и доступа к config.',
    status: 'Готов',
    lastRun: '2026-06-27 09:10',
    issues: 3,
    checks: ['directory scan', 'обобщенные injection признаки', 'backup/config paths', 'methods', 'brute force'],
    findings: [{ id: 'web-1', severity: 'Medium', title: 'Серия запросов к служебным путям', recommendation: 'Проверить WAF-правила и запретить выдачу служебных файлов.' }]
  },
  {
    id: 'kubernetes-audit-logs',
    title: 'Kubernetes Audit Log Analysis',
    description: 'Анализ событий privileged pods, rolebindings, secrets, exec и массовых удалений.',
    status: 'Плановая проверка',
    lastRun: '2026-06-23 21:15',
    issues: 1,
    checks: ['privileged pods', 'clusterrolebindings', 'secrets', 'exec', 'network policies'],
    findings: [{ id: 'kal-1', severity: 'Low', title: 'Редкое административное действие', recommendation: 'Сверить с change request и оставить запись в журнале.' }]
  },
  {
    id: 'vector-embedding-risk',
    title: 'Vector & Embedding Weakness Assessment',
    description: 'Оценка рисков embeddings, tenant isolation, metadata filtering и RAG-контента.',
    status: 'Готов',
    lastRun: '2026-06-22 17:50',
    issues: 2,
    checks: ['data leakage', 'tenant isolation', 'metadata filters', 'RAG content', 'collection ACL'],
    findings: [{ id: 'vec-1', severity: 'Medium', title: 'Нужна политика удаления embeddings', recommendation: 'Синхронизировать удаление исходных данных и векторных представлений.' }]
  }
];
