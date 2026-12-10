import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,f as n,n as r,p as i,r as a,s as o,u as s}from"./iframe-XO2BhMNy.js";import{a as c,i as l,n as u,r as d,t as f}from"./define-DxFb6Pp_.js";var p;function m(){return(m=e((()=>{r(),u(),p=class extends a{static{this.shadowRootOptions={...a.shadowRootOptions,delegatesFocus:!0}}static{this.properties={label:{type:String},open:{type:Boolean,reflect:!0},until:{type:String}}}static{this.styles=s`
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
	`}constructor(){super(),this.handleClick=async()=>{this.open=!0,this.dispatchEvent(new CustomEvent(`toggle`,{detail:{open:!0},bubbles:!0,composed:!0})),await this.updateComplete,this.renderRoot.querySelector(`.content`).focus()},this.label=`Spoiler anzeigen`,this.open=!1}get isCovered(){return!this.open&&(this.until===void 0||new Date(this.until)>new Date)}render(){let{isCovered:e}=this;return o`
			${e?o`<button
							part="button"
							type="button"
							@click=${this.handleClick}
						>
							<span class="label">${this.label}</span>
						</button>`:t}
			<div
				class="content"
				part="content"
				tabindex="-1"
				?inert=${e}
			>
				<slot></slot>
			</div>
		`}},f(`mg-spoiler`,p)})))()}var h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),r(),l(),m(),i(),{expect:h,fn:g,userEvent:_}=__STORYBOOK_MODULE_TEST__,v={title:`Design System/Components`,component:`mg-spoiler`,args:{label:`Spoiler anzeigen`,open:!1,onToggle:g()},render:({label:e,open:n,until:r,onToggle:i})=>o`
		<mg-spoiler
			label=${e}
			?open=${n}
			until=${r??t}
			@toggle=${i}
		>
			<p>
				Bruce Willis ist die ganze Zeit
				<a href="https://de.wikipedia.org/wiki/The_Sixth_Sense">tot</a>.
			</p>
		</mg-spoiler>
	`},y=e=>c(e).querySelector(`button`),b=e=>c(e).querySelector(`.content`),x={name:`Spoiler`,async play({args:e,canvasElement:t,step:n}){let r=await d(t,`mg-spoiler`);await h(r).toBeInstanceOf(p),await h(y(r)).toHaveAccessibleName(`Spoiler anzeigen`),await h(b(r)).toHaveAttribute(`inert`),await n(`keeps the covered content from being focused`,async()=>{let e=r.querySelector(`a`);e.focus(),await h(e).not.toHaveFocus()}),await n(`uncovers on click`,async()=>{await _.click(y(r)),await r.updateComplete,await h(r).toHaveAttribute(`open`),await h(y(r)).toBeNull(),await h(b(r)).not.toHaveAttribute(`inert`),await h(r.shadowRoot.activeElement).toBe(b(r)),await h(e.onToggle).toHaveBeenCalledOnce(),await h(e.onToggle).toHaveBeenCalledWith(h.objectContaining({detail:{open:!0}}))})}},S={name:`Spoiler, until a future date`,tags:[`test-only`],args:{until:`2999-12-31`,label:`Show spoiler`},async play({canvasElement:e}){let t=await d(e,`mg-spoiler`);await h(y(t)).toHaveAccessibleName(`Show spoiler`)}},C={name:`Spoiler, until a past date`,tags:[`test-only`],args:{until:`1999-04-17`},async play({canvasElement:e}){let t=await d(e,`mg-spoiler`);await h(y(t)).toBeNull(),await h(b(t)).not.toHaveAttribute(`inert`)}},w={name:`Spoiler, until an invalid date`,tags:[`test-only`],args:{until:`irgendwann`},async play({canvasElement:e}){let t=await d(e,`mg-spoiler`);await h(y(t)).toBeNull()}},T={name:`Spoiler, open`,tags:[`test-only`],args:{open:!0},async play({canvasElement:e}){let t=await d(e,`mg-spoiler`);await h(y(t)).toBeNull()}},E=[`SpoilerStory`,`FutureSpoilerStory`,`ExpiredSpoilerStory`,`InvalidSpoilerStory`,`OpenSpoilerStory`]})))()}D();export{C as ExpiredSpoilerStory,S as FutureSpoilerStory,w as InvalidSpoilerStory,T as OpenSpoilerStory,x as SpoilerStory,E as __namedExportsOrder,v as default};