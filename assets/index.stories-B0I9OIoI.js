import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,c,f,n,o,p,r,s,u}from"./iframe-W4MwvLLe.js";import{i,n as d,r as E,t as m}from"./directive-BGF3Peul.js";import{a,i as h,n as g,r as _,t as v}from"./define-DxRgFB6f.js";import{r as M,t as j}from"./if-defined-DNNJKXPG.js";import{C,S,b,c as A,i as T,l,r as D,s as O,u as k,w,x,y}from"./date-formats-CgdH9pxx.js";function N(){return(N=e((()=>{k(),w(),x(),b(),A()})))()}var P;function F(){return(F=e((()=>{c(),E(),P=m(class extends d{constructor(e){if(super(e),e.type!==i.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let c=e.element.classList;for(let e of this.st)e in t||(c.remove(e),this.st.delete(e));for(let e in t){let f=!!t[e];f===this.st.has(e)||this.nt?.has(e)||(f?(c.add(e),this.st.add(e)):(c.remove(e),this.st.delete(e)))}return o}})})))()}function I(){return(I=e((()=>{F()})))()}var L;function R(){return(R=e((()=>{n(),I(),j(),A(),N(),D(),g(),L=class extends r{static{this.properties={history:{attribute:!1}}}static{this.styles=u`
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
	`}renderMessage({content:e,name:c,timestamp:f,isEmoji:n=!1,isMe:o=!1,isAction:p=!1}){return p?s`<li class="action">${e}</li>`:s`
			<li
				class=${P({bubble:!0,me:o,emoji:n})}
				tabindex=${M(f?0:void 0)}
			>
				${c===void 0||c===``?t:s`<span class="name" ?hidden=${n}
								>${c}</span
							>`}
				<q>${e}</q>
				${f?s`<time datetime=${O(f,T)}
								>${function(e,t,c){let[f,n]=S(void 0,e,t),o=C(),p=o.locale??l,r=o.weekStartsOn??o.locale?.options?.weekStartsOn??0,s=y(f,n),u;if(isNaN(s))throw RangeError(`Invalid time value`);u=s<-6?`other`:s<-1?`lastWeek`:s<0?`yesterday`:s<1?`today`:s<2?`tomorrow`:s<7?`nextWeek`:`other`;let i=p.formatRelative(u,f,n,{locale:p,weekStartsOn:r});return O(f,i,{locale:p,weekStartsOn:r})}(f,new Date)}</time
							>`:t}
			</li>
		`}render(){return!Array.isArray(this.history)||this.history.length===0?t:s`
			<ol part="list">
				${this.history.map(e=>this.renderMessage(e))}
			</ol>
		`}},v(`mg-chat`,L)})))()}var z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{f(),n(),h(),R(),p(),{expect:z}=__STORYBOOK_MODULE_TEST__,B={title:`Features/Chat`,component:`mg-chat`,args:{history:[{name:`Costello`,content:`Look, you gotta first baseman?`,timestamp:new Date(1938,2,24,12,11,10)},{name:`Abbott`,content:`Certainly.`,timestamp:new Date(1938,2,24,12,11,35),isMe:!0},{name:`Costello`,content:`Who’s playing first?`,timestamp:new Date(1938,2,24,12,11,50)},{name:`Abbott`,content:`That’s right.`,timestamp:new Date(1938,2,24,12,12,4),isMe:!0},{content:`Costello becomes exasperated.`,isAction:!0},{name:`Costello`,content:`When you pay off the first baseman every month, who gets the money?`,timestamp:new Date(1938,2,24,12,12,39)},{name:`Abbott`,content:`Every dollar of it.`,timestamp:new Date(1938,2,24,12,12,50),isMe:!0},{name:`Abbott`,content:`😁`,timestamp:new Date(1938,2,24,12,13,0),isMe:!0,isEmoji:!0}]},render:({history:e})=>s`<mg-chat .history=${e}></mg-chat>`},V={name:`Chat`,async play({canvasElement:e,step:t}){let c=await _(e,`mg-chat`),f=a(c);await z(c).toBeInstanceOf(L),await z(f.querySelectorAll(`li`)).toHaveLength(8),await t(`renders actions`,async()=>{let e=f.querySelectorAll(`.action`);await z(e).toHaveLength(1),await z(e[0]).toHaveTextContent(`Costello becomes exasperated.`)}),await t(`renders own messages`,async()=>{await z(f.querySelectorAll(`.bubble`)).toHaveLength(7),await z(f.querySelectorAll(`.bubble.me`)).toHaveLength(4)}),await t(`renders names, but hides them for emoji`,async()=>{let e=f.querySelectorAll(`.name`);await z(e).toHaveLength(7),await z(e[0]).toHaveTextContent(`Costello`),await z(e[0]).toBeVisible(),await z(f.querySelector(`.emoji`).querySelector(`.name`)).not.toBeVisible()}),await t(`makes timestamps reachable by keyboard`,async()=>{let e=f.querySelector(`.bubble`),t=e.querySelector(`time`);await z(e).toHaveAttribute(`tabindex`,`0`),await z(t).toHaveAttribute(`datetime`,`1938-03-24`),await z(t).not.toBeVisible(),e.focus({focusVisible:!0}),await z(t).toBeVisible()})}},H={name:`Chat, basic`,tags:[`test-only`],args:{history:[{content:`O HAI! 👋🏼`}]},async play({canvasElement:e}){let t=await _(e,`mg-chat`),c=a(t).querySelector(`.bubble`);await z(c).not.toHaveClass(`me`,`emoji`),await z(c).not.toHaveAttribute(`tabindex`),await z(c.querySelector(`.name`)).toBeNull(),await z(c.querySelector(`time`)).toBeNull(),await z(c.querySelector(`q`)).toHaveTextContent(`O HAI! 👋🏼`)}},U={name:`Chat, repeated messages`,tags:[`test-only`],args:{history:[{content:`OK`},{content:`OK`,isMe:!0}]},async play({canvasElement:e}){let t=await _(e,`mg-chat`);await z(a(t).querySelectorAll(`q`)).toHaveLength(2)}},W={name:`Chat, empty`,tags:[`test-only`],args:{history:[]},async play({canvasElement:e}){let t=await _(e,`mg-chat`);await z(a(t).querySelector(`ol`)).toBeNull()}},G={name:`Chat, without history`,tags:[`test-only`],render:()=>s`<mg-chat></mg-chat>`,async play({canvasElement:e}){let t=await _(e,`mg-chat`);await z(a(t).querySelector(`ol`)).toBeNull()}},K=[`ChatStory`,`BasicChatStory`,`RepeatedChatStory`,`EmptyChatStory`,`NoHistoryChatStory`]})))()}q();export{H as BasicChatStory,V as ChatStory,W as EmptyChatStory,G as NoHistoryChatStory,U as RepeatedChatStory,K as __namedExportsOrder,B as default};