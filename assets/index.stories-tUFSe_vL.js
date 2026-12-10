import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,c as n,f as r,n as i,o as a,p as o,r as s,s as c,u as l}from"./iframe-XO2BhMNy.js";import{i as u,n as d,r as f,t as p}from"./directive-DYJZnM59.js";import{a as m,i as h,n as g,r as _,t as v}from"./define-DxFb6Pp_.js";import{r as y,t as b}from"./if-defined-JKKopYaH.js";import{C as x,S,b as C,c as w,i as T,l as E,r as D,s as O,u as k,w as A,x as j,y as M}from"./date-formats-DaRsm3Hx.js";function N(e,t,n){let[r,i]=S(n?.in,e,t),a=x(),o=n?.locale??a.locale??E,s=n?.weekStartsOn??n?.locale?.options?.weekStartsOn??a.weekStartsOn??a.locale?.options?.weekStartsOn??0,c=M(r,i);if(isNaN(c))throw RangeError(`Invalid time value`);let l;l=c<-6?`other`:c<-1?`lastWeek`:c<0?`yesterday`:c<1?`today`:c<2?`tomorrow`:c<7?`nextWeek`:`other`;let u=o.formatRelative(l,r,i,{locale:o,weekStartsOn:s});return O(r,u,{locale:o,weekStartsOn:s})}function P(){return(P=e((()=>{k(),A(),j(),C(),w()})))()}var F;function I(){return(I=e((()=>{n(),f(),F=p(class extends d{constructor(e){if(super(e),e.type!==u.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return a}})})))()}function L(){return(L=e((()=>{I()})))()}var R;function z(){return(z=e((()=>{i(),L(),b(),w(),P(),D(),g(),R=class extends s{static{this.properties={history:{attribute:!1}}}static{this.styles=l`
		:host {
			--chat-font: var(--font, system-ui);
			--chat-text: var(
				--text,
				light-dark(
					oklch(49% 0.0102 248.04deg),
					oklch(84% 0.0102 95.19deg)
				)
			);
			--chat-dialog: var(
				--dialog,
				light-dark(
					oklch(65% 0.0144 251.62deg / 10%),
					oklch(24% 0.0189 262.13deg)
				)
			);
			--chat-dialog-me: var(
				--dialog-me,
				light-dark(
					oklch(60% 0.2606 301.75deg / 20%),
					oklch(48% 0.0732 305.7deg)
				)
			);
			--chat-muted: var(
				--muted,
				light-dark(
					oklab(54.718% -0.0021 -0.0103),
					oklch(69% 0.0144 95.32deg)
				)
			);
		}

		ol {
			display: flex;
			flex-direction: column;
			padding: 0;
			list-style: none;
			font-family: var(--chat-font);
			line-height: 1.25;
		}

		.action {
			align-self: center;
			margin-block: 0.5rem;
			margin-inline: 0;
			text-align: center;
			max-inline-size: 80%;
			font-size: 0.75rem;
			font-weight: bold;
			color: var(--chat-muted);
		}

		.bubble {
			position: relative;
			align-self: flex-start;
			padding: 0.5rem;
			border-radius: 0.75rem;
			outline: 0;
			max-inline-size: 60%;
			color: var(--chat-text);
			background-color: var(--chat-dialog);
			box-sizing: border-box;
		}

		.bubble.me {
			align-self: flex-end;
			background-color: var(--chat-dialog-me);
		}

		.bubble.emoji {
			padding: 0;
			font-size: 4em;
			background-color: transparent;
		}

		.bubble + li {
			margin-block-start: 0.5rem;
		}

		.name {
			display: block;
			margin-block-end: 0.25em;
			font-size: 0.75rem;
			font-weight: bold;
		}

		.name[hidden] {
			display: none;
		}

		q {
			display: block;
			quotes: none;
		}

		time {
			display: none;
			position: absolute;
			inset-block-start: 100%;
			inset-inline: 0.6667em auto;
			margin-block-start: 0.25em;
			text-align: start;
			font-size: 0.75rem;
			color: var(--chat-muted);
			opacity: 0.75;
			white-space: nowrap;
		}

		.me time {
			inset-inline: auto 0.6667em;
			text-align: end;
		}

		.bubble:active time,
		.bubble:focus-visible time {
			display: block;
		}
	`}renderMessage({content:e,name:n,timestamp:r,isEmoji:i=!1,isMe:a=!1,isAction:o=!1}){return o?c`<li class="action">${e}</li>`:c`
			<li
				class=${F({bubble:!0,me:a,emoji:i})}
				tabindex=${y(r?0:void 0)}
			>
				${n===void 0||n===``?t:c`<span class="name" ?hidden=${i}
								>${n}</span
							>`}
				<q>${e}</q>
				${r?c`<time datetime=${O(r,T)}
								>${N(r,new Date)}</time
							>`:t}
			</li>
		`}render(){return!Array.isArray(this.history)||this.history.length===0?t:c`
			<ol part="list">
				${this.history.map(e=>this.renderMessage(e))}
			</ol>
		`}},v(`mg-chat`,R)})))()}var B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{r(),i(),h(),z(),o(),{expect:B}=__STORYBOOK_MODULE_TEST__,V={title:`Features/Chat`,component:`mg-chat`,args:{history:[{name:`Costello`,content:`Look, you gotta first baseman?`,timestamp:new Date(1938,2,24,12,11,10)},{name:`Abbott`,content:`Certainly.`,timestamp:new Date(1938,2,24,12,11,35),isMe:!0},{name:`Costello`,content:`Who’s playing first?`,timestamp:new Date(1938,2,24,12,11,50)},{name:`Abbott`,content:`That’s right.`,timestamp:new Date(1938,2,24,12,12,4),isMe:!0},{content:`Costello becomes exasperated.`,isAction:!0},{name:`Costello`,content:`When you pay off the first baseman every month, who gets the money?`,timestamp:new Date(1938,2,24,12,12,39)},{name:`Abbott`,content:`Every dollar of it.`,timestamp:new Date(1938,2,24,12,12,50),isMe:!0},{name:`Abbott`,content:`😁`,timestamp:new Date(1938,2,24,12,13,0),isMe:!0,isEmoji:!0}]},render:({history:e})=>c`<mg-chat .history=${e}></mg-chat>`},H={name:`Chat`,async play({canvasElement:e,step:t}){let n=await _(e,`mg-chat`),r=m(n);await B(n).toBeInstanceOf(R),await B(r.querySelectorAll(`li`)).toHaveLength(8),await t(`renders actions`,async()=>{let e=r.querySelectorAll(`.action`);await B(e).toHaveLength(1),await B(e[0]).toHaveTextContent(`Costello becomes exasperated.`)}),await t(`renders own messages`,async()=>{await B(r.querySelectorAll(`.bubble`)).toHaveLength(7),await B(r.querySelectorAll(`.bubble.me`)).toHaveLength(4)}),await t(`renders names, but hides them for emoji`,async()=>{let e=r.querySelectorAll(`.name`);await B(e).toHaveLength(7),await B(e[0]).toHaveTextContent(`Costello`),await B(e[0]).toBeVisible(),await B(r.querySelector(`.emoji`).querySelector(`.name`)).not.toBeVisible()}),await t(`makes timestamps reachable by keyboard`,async()=>{let e=r.querySelector(`.bubble`),t=e.querySelector(`time`);await B(e).toHaveAttribute(`tabindex`,`0`),await B(t).toHaveAttribute(`datetime`,`1938-03-24`),await B(t).not.toBeVisible(),e.focus({focusVisible:!0}),await B(t).toBeVisible()})}},U={name:`Chat, basic`,tags:[`test-only`],args:{history:[{content:`O HAI! 👋🏼`}]},async play({canvasElement:e}){let t=await _(e,`mg-chat`),n=m(t).querySelector(`.bubble`);await B(n).not.toHaveClass(`me`,`emoji`),await B(n).not.toHaveAttribute(`tabindex`),await B(n.querySelector(`.name`)).toBeNull(),await B(n.querySelector(`time`)).toBeNull(),await B(n.querySelector(`q`)).toHaveTextContent(`O HAI! 👋🏼`)}},W={name:`Chat, repeated messages`,tags:[`test-only`],args:{history:[{content:`OK`},{content:`OK`,isMe:!0}]},async play({canvasElement:e}){let t=await _(e,`mg-chat`);await B(m(t).querySelectorAll(`q`)).toHaveLength(2)}},G={name:`Chat, empty`,tags:[`test-only`],args:{history:[]},async play({canvasElement:e}){let t=await _(e,`mg-chat`);await B(m(t).querySelector(`ol`)).toBeNull()}},K={name:`Chat, without history`,tags:[`test-only`],render:()=>c`<mg-chat></mg-chat>`,async play({canvasElement:e}){let t=await _(e,`mg-chat`);await B(m(t).querySelector(`ol`)).toBeNull()}},q=[`ChatStory`,`BasicChatStory`,`RepeatedChatStory`,`EmptyChatStory`,`NoHistoryChatStory`]})))()}J();export{U as BasicChatStory,H as ChatStory,G as EmptyChatStory,K as NoHistoryChatStory,W as RepeatedChatStory,q as __namedExportsOrder,V as default};