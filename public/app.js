const api = async (url, body) => {
  const r = await fetch(url, body && { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const data = await r.json();
  if (!r.ok) throw new Error(data.error);
  return data;
};
Vue.createApp({
  data: () => ({
    pages: { translate: '髒話翻譯', reply: '幫我回話', duel: '舒壓對罵', tips: '建議這麼說' },
    styles: ['隨機混搭', '海洋生物', '植物園', '家電', '古裝宮廷', '文言文'],
    page: 'translate', style: '隨機混搭', menu: false, busy: false, note: '',
    text: { translate: '', reply: '', duel: '' }, results: { translate: [], reply: [] },
    chat: [], tips: [], orig: '', better: ''
  }),
  methods: {
    async go(id) {
      this.page = id; this.menu = false; this.note = '';
      await this.$nextTick();
      gsap.fromTo(this.$refs.card, { rotationY: -100, transformOrigin: 'left center' }, { rotationY: 0, duration: .8 });
      ScrollTrigger.refresh();
      if (id === 'tips') try { this.tips = await api('/api/tips'); } catch (e) { this.note = '讀取失敗'; }
    },
    async send() {
      const mode = this.page, text = this.text[mode].trim(), chat = this.chat;
      if (!text) return (this.note = '請先輸入文字');
      this.busy = true; this.note = '想詞中…';
      if (mode === 'duel') { chat.push({ me: true, text }); this.text.duel = ''; }
      try {
        const r = await api('/api/generate', { mode, text, style: this.style });
        if (mode === 'duel') chat.push({ text: r.lines.join(' ') }); else this.results[mode] = r.lines;
        this.note = r.ai ? '' : '目前顯示內建訊息（非 AI 生成）';
      } catch (e) { this.note = e.message || '連線失敗'; }
      this.busy = false;
    },
    suggest(line) { this.orig = this.text[this.page].slice(0, 200); this.better = line; this.go('tips'); },
    async post() {
      try {
        const t = await api('/api/tips', { orig: this.orig, better: this.better });
        this.tips.unshift(t); this.better = ''; this.note = '收到，已加入資料庫';
      } catch (e) { this.note = e.message || '投稿失敗'; }
    }
  },
  mounted() {
    gsap.registerPlugin(ScrollTrigger);
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.cloud').forEach((c, i) =>
        gsap.to(c, { y: -150 * (i + 1), x: i ? -60 : 60, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } }));
    });
  }
}).mount('#app');
