/* Buyer guidance and transparent email handoff. No personal data is sent by this script. */
(() => {
  'use strict';
  const email = 'timtim77@qq.com';
  const journal = document.querySelector('#journal');
  if (journal) {
    const section = document.createElement('section');
    section.className = 'buyer-guide';
    section.id = 'buyer-guide';
    section.innerHTML = `<div class="container">
      <span class="section-kicker">A CLEARER CHOICE · 产品与采购</span>
      <h2 class="section-title">从了解一枚蛋开始。</h2>
      <p class="guide-intro">不论是家庭选购还是企业采购，先了解产品、检测资料和交付安排，才能选得更安心。</p>
      <div class="guide-grid">
        <article class="guide-card"><span class="guide-no">01 / NUTRITION</span><h3>这些营养名词是什么？</h3><p><strong>DHA</strong> 是一种 Omega-3 脂肪酸；<strong>叶黄素</strong>是一种类胡萝卜素。鸡蛋中的具体含量会因饲养及产品批次等因素变化，应以对应样品检测结果为准。</p></article>
        <article class="guide-card"><span class="guide-no">02 / FEEDING</span><h3>为什么关注鲜藻喂养？</h3><p>微藻可以作为蛋鸡日粮原料之一。不同藻种、配方和养殖管理方式可能影响蛋品特性；具体喂养方案及原料信息，欢迎向我们咨询确认。</p></article>
        <article class="guide-card"><span class="guide-no">03 / REPORTS</span><h3>怎么看检测资料？</h3><ul><li>先看报告日期、检测机构和样品名称。</li><li>核对检测项目、单位及数值。</li><li>确认样品与实际采购批次是否对应。</li></ul></article>
      </div>
      <div class="guide-note"><strong>关于历史检测：</strong>网站提及的 2022 年检测结果仅对应当时送检样品，不能代表当前销售批次。当前批次的检测和溯源资料请在采购前咨询确认；批次查询服务尚未上线。</div>
      <div class="guide-actions"><a class="btn btn-primary" href="#contact">咨询产品与检测资料</a><a class="btn btn-outline" href="#wholesale">了解企业采购</a></div>
    </div>`;
    journal.before(section);
  }
  const formNote = document.querySelector('#form-mode-note');
  if (formNote) formNote.textContent = '填写后将生成询价摘要。您需手动打开邮件并发送，公司才会收到；也可复制内容联系商务人员。';
  const button = document.querySelector('#submit-button');
  if (button && (typeof SITE_CONFIG === 'undefined' || !SITE_CONFIG.FORM_ENDPOINT)) button.textContent = '生成询价并选择发送方式';
  const description = document.querySelector('#inquiry-dialog .modal-copy');
  if (description) description.textContent = '询价尚未发送。您可以打开邮件客户端，核对后主动发送；也可以复制或下载内容。';
  const actions = document.querySelector('#inquiry-dialog .modal-actions');
  if (actions) {
    const link = document.createElement('a');
    link.className = 'btn btn-primary';
    link.href = 'mailto:' + email;
    link.textContent = '打开邮件发送';
    link.addEventListener('click', () => {
      const text = document.querySelector('#inquiry-output')?.textContent || '';
      link.href = 'mailto:' + email + '?subject=' + encodeURIComponent('愉新纪鲜蛋采购与合作咨询') + '&body=' + encodeURIComponent(text);
    });
    actions.prepend(link);
    const note = document.createElement('p');
    note.className = 'email-send-note';
    note.textContent = '需要设备已设置邮件应用；如果无法打开，请复制内容发送至 ' + email + '。';
    actions.after(note);
  }
  const contact = document.querySelector('#contact .contact-meta');
  if (contact) {
    const p = document.createElement('p');
    p.className = 'email-contact';
    p.innerHTML = '商务邮箱<br><a href="mailto:' + email + '">' + email + '</a>';
    contact.append(p);
  }
  const privacy = document.querySelector('#privacy-body');
  if (privacy) privacy.textContent = '本页面不会自动向公司提交表单，也不会将表单信息保存到浏览器存储。您可以选择将需求复制、下载，或打开邮件应用并自行发送。发送后，邮件由您使用的邮件服务处理，并送达所填写的收件邮箱。';
  document.querySelector('#wholesale .dha-panel strong')?.classList.add('historic-value');
})();
