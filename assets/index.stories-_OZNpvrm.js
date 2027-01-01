import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a,f,n,p,r,s,u}from"./iframe-W4MwvLLe.js";import{a as c,i,n as o,r as d,t}from"./define-DxRgFB6f.js";var l;function m(){return(m=e((()=>{n(),o(),l=class extends r{static{this.shadowRootOptions={...r.shadowRootOptions,delegatesFocus:!0}}static{this.properties={label:{type:String},open:{type:Boolean,reflect:!0},until:{type:String}}}static{this.styles=u`
		:host {
			--spoiler-quote: var(
				--quote,
				light-dark(
					oklch(71% 0.1793 125.62deg),
					oklch(94% 0.1793 124.53deg)
				)
			);
			--spoiler-page: var(
				--page,
				light-dark(oklch(99% 0 0deg), oklch(27% 0 159.46deg))
			);
			--spoiler-emphasis: var(
				--emphasis,
				light-dark(oklch(17% 0 266.68deg), oklch(99% 0 0deg))
			);

			display: block;
			position: relative;
			border-radius: 0.5em;
		}

		/* Keeps the margins of slotted content inside, so the cover spans them. */
		.content {
			display: flow-root;
		}

		.content:focus {
			outline: 0;
		}

		button {
			display: flex;
			position: absolute;
			inset: 0;
			z-index: 1;
			inline-size: 100%;
			overflow: hidden;
			margin: 0;
			padding: 0;
			border: 1px solid var(--spoiler-quote);
			border-radius: 0.5em;
			font-size: inherit;
			font-family: inherit;
			font-weight: 600;
			text-transform: uppercase;
			color: var(--spoiler-emphasis);
			background-color: transparent;
			background-image: repeating-linear-gradient(
				135deg,
				var(--spoiler-quote),
				var(--spoiler-quote) 20px,
				var(--spoiler-page) 20px,
				var(--spoiler-page) 40px
			);
			box-sizing: border-box;
			cursor: pointer;
		}

		.label {
			position: absolute;
			inset-block-start: 0;
			inset-inline: 0;
			padding-block: 0.5em;
			padding-inline: 1em;
			color: var(--spoiler-emphasis);
			background-color: var(--spoiler-page);
			letter-spacing: 0.25ex;
		}

		@media (width >= 740px) {
			.label {
				inset-block-start: 50%;
				inset-inline: 50% auto;
				border: 1px solid var(--spoiler-quote);
				border-radius: 2em;
				translate: -50% -50%;
				white-space: nowrap;
			}
		}
	`}constructor(){super(),this.handleClick=async()=>{this.open=!0,this.dispatchEvent(new CustomEvent(`toggle`,{detail:{open:!0},bubbles:!0,composed:!0})),await this.updateComplete,this.renderRoot.querySelector(`.content`).focus()},this.label=`Spoiler anzeigen`,this.open=!1}get isCovered(){return!this.open&&(this.until===void 0||new Date(this.until)>new Date)}render(){let{isCovered:e}=this;return s`
			${e?s`<button
							part="button"
							type="button"
							@click=${this.handleClick}
						>
							<span class="label">${this.label}</span>
						</button>`:a}
			<div
				class="content"
				part="content"
				tabindex="-1"
				?inert=${e}
			>
				<slot></slot>
			</div>
		`}},t(`mg-spoiler`,l)})))()}var h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{f(),n(),i(),m(),p(),{expect:h,fn:g,userEvent:_}=__STORYBOOK_MODULE_TEST__,v={title:`Design System/Components`,component:`mg-spoiler`,args:{label:`Spoiler anzeigen`,open:!1,onToggle:g()},render:({label:e,open:f,until:n,onToggle:p})=>s`
		<mg-spoiler
			label=${e}
			?open=${f}
			until=${n??a}
			@toggle=${p}
		>
			<p>
				Bruce Willis ist die ganze Zeit
				<a href="https://de.wikipedia.org/wiki/The_Sixth_Sense">tot</a>.
			</p>
		</mg-spoiler>
	`},y=e=>c(e).querySelector(`button`),b=e=>c(e).querySelector(`.content`),x={name:`Spoiler`,async play({args:e,canvasElement:a,step:f}){let n=await d(a,`mg-spoiler`);await h(n).toBeInstanceOf(l),await h(y(n)).toHaveAccessibleName(`Spoiler anzeigen`),await h(b(n)).toHaveAttribute(`inert`),await f(`keeps the covered content from being focused`,async()=>{let e=n.querySelector(`a`);e.focus(),await h(e).not.toHaveFocus()}),await f(`uncovers on click`,async()=>{await _.click(y(n)),await n.updateComplete,await h(n).toHaveAttribute(`open`),await h(y(n)).toBeNull(),await h(b(n)).not.toHaveAttribute(`inert`),await h(n.shadowRoot.activeElement).toBe(b(n)),await h(e.onToggle).toHaveBeenCalledOnce(),await h(e.onToggle).toHaveBeenCalledWith(h.objectContaining({detail:{open:!0}}))})}},S={name:`Spoiler, until a future date`,tags:[`test-only`],args:{until:`2999-12-31`,label:`Show spoiler`},async play({canvasElement:e}){let a=await d(e,`mg-spoiler`);await h(y(a)).toHaveAccessibleName(`Show spoiler`)}},C={name:`Spoiler, until a past date`,tags:[`test-only`],args:{until:`1999-04-17`},async play({canvasElement:e}){let a=await d(e,`mg-spoiler`);await h(y(a)).toBeNull(),await h(b(a)).not.toHaveAttribute(`inert`)}},w={name:`Spoiler, until an invalid date`,tags:[`test-only`],args:{until:`irgendwann`},async play({canvasElement:e}){let a=await d(e,`mg-spoiler`);await h(y(a)).toBeNull()}},T={name:`Spoiler, open`,tags:[`test-only`],args:{open:!0},async play({canvasElement:e}){let a=await d(e,`mg-spoiler`);await h(y(a)).toBeNull()}},E=[`SpoilerStory`,`FutureSpoilerStory`,`ExpiredSpoilerStory`,`InvalidSpoilerStory`,`OpenSpoilerStory`]})))()}D();export{C as ExpiredSpoilerStory,S as FutureSpoilerStory,w as InvalidSpoilerStory,T as OpenSpoilerStory,x as SpoilerStory,E as __namedExportsOrder,v as default};