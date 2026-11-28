// Bilingual copy for the /for-guides page. Shared by the React page and the
// server-rendered HTML in server/_core/seo.ts so both always say the same thing.
// Guides mostly read Chinese, so every block carries both languages.

export type Bilingual = { en: string; zh: string };

export const forGuides = {
  metaTitle: "For Guides: Your Profile on MeetChengdu",
  metaDescription:
    "Are you a Chengdu guide listed on MeetChengdu? What the site is, why your profile is here, and how to claim, correct or remove it. Free, no commission.",
  title: { en: "For guides", zh: "致导游" } satisfies Bilingual,
  intro: {
    en: "If you're an English-speaking guide in Chengdu or Sichuan and found your name here, this page explains what MeetChengdu is and what you can do about your profile.",
    zh: "如果你是成都或四川的英语导游，并在这里看到了自己的名字，这一页会说明 MeetChengdu 是什么，以及你可以如何处理自己的资料。",
  } satisfies Bilingual,
  sections: [
    {
      title: { en: "What MeetChengdu is", zh: "MeetChengdu 是什么" },
      body: {
        en: "An independent, English-language website for foreign visitors to Chengdu. It publishes practical travel articles (the Panda Base, Sanxingdui, getting around, guide prices) and a directory of English-speaking local guides.",
        zh: "一个面向外国游客的独立英文成都旅行网站，发布实用的旅行文章（熊猫基地、三星堆、交通、导游价格等），以及一份成都英语导游的目录。",
      },
    },
    {
      title: { en: "Why your profile is here", zh: "为什么你的资料会出现在这里" },
      body: {
        en: "We only list guides who publicly advertise English-language guiding in Chengdu or Sichuan, and we only use what you have published yourself, such as your Xiaohongshu profile and one of your posts. We don't copy private contact details. Every profile links back to your own public account, so visitors contact you directly.",
        zh: "我们只收录在网上公开宣传自己提供成都或四川英语导游服务的导游，资料只来自你自己公开发布的内容，例如你的小红书主页和其中一篇笔记。我们不会复制私人联系方式。每份资料都链接回你自己的公开账号，游客会直接联系你。",
      },
    },
    {
      title: { en: "Free, with no commission", zh: "免费，不抽佣" },
      body: {
        en: "Being listed is free. MeetChengdu doesn't take bookings or payments, doesn't charge commission and doesn't sell your details. Prices and arrangements are always between you and your guests.",
        zh: "被收录完全免费。MeetChengdu 不代订、不收款、不抽佣，也不会出售你的信息。价格和行程安排始终由你和游客直接商定。",
      },
    },
  ],
  actionsTitle: { en: "What you can do", zh: "你可以做什么" } satisfies Bilingual,
  actions: [
    {
      title: { en: "Claim your profile", zh: "认领资料" },
      body: {
        en: "Tell us it's you, and send the details you'd like visitors to see: the services you offer, your languages, the routes you know best and how you prefer to be contacted. Claimed profiles are marked as claimed.",
        zh: "告诉我们这是你本人，并发来你希望游客看到的信息：提供的服务、会讲的语言、最熟悉的路线，以及你希望游客怎样联系你。认领后的资料会标注为“已认领”。",
      },
    },
    {
      title: { en: "Correct something", zh: "修改信息" },
      body: {
        en: "If anything on your profile is wrong or out of date, let us know and we'll fix it.",
        zh: "如果资料里有任何错误或过时的信息，告诉我们，我们会更正。",
      },
    },
    {
      title: { en: "Remove your profile", zh: "要求删除" },
      body: {
        en: "If you'd rather not be listed, ask us and we'll take your profile down.",
        zh: "如果你不希望被收录，告诉我们，我们会把你的资料撤下。",
      },
    },
  ],
  cta: { en: "Claim, correct or remove your profile", zh: "认领、修改或删除资料" } satisfies Bilingual,
  ctaNote: {
    en: "All three use the same short form. Choose the request type, and add a link to your account so we can confirm it's you.",
    zh: "三种申请都用同一个简短表单。选择申请类型，并附上你的账号链接，方便我们确认是你本人。",
  } satisfies Bilingual,
} as const;
