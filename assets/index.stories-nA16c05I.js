import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a,f,n,p,r,s,u}from"./iframe-W4MwvLLe.js";import{r as _,t}from"./style-map-FeLGjSTH.js";import{a as o,i,n as l,r as d,t as m}from"./define-DxRgFB6f.js";import{r as h,t as g}from"./if-defined-DNNJKXPG.js";import{c,i as v,r as y,s as b}from"./date-formats-CgdH9pxx.js";import{i as x,n as S,r as C,t as w}from"./date-time-converter-BkNZCMCC.js";var T,E,D;function O(){return(O=e((()=>{n(),g(),c(),x(),y(),S(),l(),T=e=>{try{return{iso:b(e,v),display:b(e,`dd. MMM yyyy`,{locale:C})}}catch{}},E=e=>e!==void 0&&e!==``,D=class extends r{static{this.properties={from:{type:String},fromName:{type:String,attribute:`from-name`},to:{type:String},toName:{type:String,attribute:`to-name`},flight:{type:String},date:{converter:w},passenger:{type:String},label:{type:String}}}static{this.styles=u`
		:host {
			--boarding-pass-surface: var(
				--boarding-pass-background,
				var(
					--lightgrey,
					light-dark(oklch(85% 0 0deg), oklch(51% 0 0deg))
				)
			);

			display: block;
			font-family: var(--font, system-ui);
			color: var(--boarding-pass-color, inherit);
		}

		aside {
			display: grid;
			align-items: stretch;
			grid-template-areas: 'flight flight' 'logo data';
			inline-size: 100%;
			fill: currentcolor;
		}

		aside > * {
			background-color: var(--boarding-pass-surface);
		}

		.logo {
			grid-area: logo;
			display: flex;
			align-items: center;
			justify-content: end;
			padding-block: 0 1em;
			padding-inline: 0 0.25em;
			border-radius: 0 0 0 10px;
		}

		::slotted(svg) {
			block-size: 2em;
			inline-size: 2em;
		}

		.flight {
			grid-area: flight;
			display: flex;
			justify-content: space-around;
			align-items: center;
			padding-inline: 0.5em;
			font-size: 2.25em;
			border-radius: 10px 10px 0 0;
		}

		abbr {
			text-decoration: none;
		}

		.flight svg {
			block-size: 1em;
			inline-size: 1em;
			flex-shrink: 0;
		}

		ul {
			grid-area: data;
			display: flex;
			align-items: center;
			margin: 0;
			padding-block: 0 1em;
			padding-inline: 0.25em 0;
			border-radius: 0 0 10px;
			line-height: 1.25;
			list-style-type: none;
		}

		li {
			flex-grow: 1;
		}

		li:not(.flight-number) {
			display: none;
		}

		strong {
			margin-inline-end: 0.5ex;
		}

		@media screen and (width >= 740px) {
			aside {
				grid-template-areas: 'flight logo' 'data logo';
				grid-template-columns: 1fr minmax(min-content, 144px);
			}

			.logo {
				position: relative;
				padding: 1em;
				border-radius: 10px;
				corner-start-start-shape: scoop;
				corner-end-start-shape: scoop;
				justify-content: center;
				aspect-ratio: 1;
			}

			::slotted(svg) {
				block-size: auto;
				inline-size: 100%;
			}

			.logo::after {
				content: '';
				position: absolute;
				inset-block: 10px;
				inset-inline: 0;
				border-inline-start: 1px dashed;
				inline-size: 1px;
				opacity: 0.5;
			}

			.flight {
				padding-inline: 2em;
				corner-start-end-shape: scoop;
			}

			ul {
				padding-block: 1em;
				padding-inline: 2em;
				border-radius: 0 0 10px 10px;
				corner-end-end-shape: scoop;
			}

			li,
			li:not(.flight-number) {
				display: flex;
				flex-direction: column;
				text-transform: uppercase;
			}

			strong {
				margin-inline-end: 0;
			}
		}
	`}constructor(){super(),this.passenger=`Marc Görtz`,this.label=`Boarding Pass`}renderAirport(e,f){return E(e)?s`<abbr title=${h(f)}>${e.toUpperCase()}</abbr>`:a}render(){let e=T(this.date);return s`
			<aside part="pass" aria-label=${this.label}>
				<div class="logo"><slot name="logo"></slot></div>
				<div class="flight">
					${this.renderAirport(this.from,this.fromName)}
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="12"
						height="12"
						viewBox="0 0 24 24"
						role="img"
					>
						<title>nach</title>
						<path
							transform="rotate(90 12 12)"
							d="M21 16v-2l-8-5V3.5C13 2.67 12.33 2 11.5 2S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
						/>
					</svg>
					${this.renderAirport(this.to,this.toName)}
				</div>
				<ul>
					<li class="passenger">
						<strong>Passagier</strong>
						<span>${this.passenger}</span>
					</li>
					${E(this.flight)?s`<li class="flight-number">
									<strong>Flug</strong>
									<span>${this.flight}</span>
								</li>`:a}
					${e?s`<li class="date">
									<strong>Datum</strong>
									<time datetime=${e.iso}
										>${e.display}</time
									>
								</li>`:a}
				</ul>
			</aside>
		`}},m(`mg-boarding-pass`,D)})))()}var k,A,j,M,N,P;function F(){return(F=e((()=>{f(),n(),t(),i(),O(),p(),{expect:k}=__STORYBOOK_MODULE_TEST__,A={title:`Features/Boarding Pass`,component:`mg-boarding-pass`,args:{from:`dus`,fromName:`Düsseldorf International`,to:`MUC`,toName:`Flughafen München`,flight:`LH 2015`,date:`2026-11-28T07:15:00`,passenger:`Marc Görtz`},argTypes:{background:{control:`color`},color:{control:`color`}},render:({from:e,fromName:f,to:n,toName:p,flight:r,date:u,passenger:t,background:o,color:i})=>s`
		<mg-boarding-pass
			style=${_({"--boarding-pass-background":o,"--boarding-pass-color":i})}
			from=${e??a}
			from-name=${f??a}
			to=${n??a}
			to-name=${p??a}
			flight=${r??a}
			date=${u??a}
			passenger=${t}
		>
			<svg slot="logo" viewBox="0 0 24 24" aria-hidden="true">
				<circle cx="12" cy="12" r="10" />
			</svg>
		</mg-boarding-pass>
	`},j={name:`Boarding pass`,async play({canvasElement:e,step:a}){let f=await d(e,`mg-boarding-pass`),n=o(f);await k(f).toBeInstanceOf(D),await k(n.querySelector(`aside`)).toHaveAccessibleName(`Boarding Pass`),await a(`renders the route`,async()=>{let[e,a]=n.querySelectorAll(`abbr`);await k(e).toHaveTextContent(`DUS`),await k(e).toHaveAttribute(`title`,`Düsseldorf International`),await k(a).toHaveTextContent(`MUC`),await k(a).toHaveAttribute(`title`,`Flughafen München`),await k(n.querySelector(`svg[role="img"]`)).toHaveAccessibleName(`nach`)}),await a(`renders the flight data`,async()=>{await k(n.querySelector(`.passenger`)).toHaveTextContent(`Passagier Marc Görtz`),await k(n.querySelector(`.flight-number`)).toHaveTextContent(`Flug LH 2015`),await k(n.querySelector(`time`)).toHaveAttribute(`datetime`,`2026-11-28`),await k(n.querySelector(`time`)).toHaveTextContent(`28. Nov. 2026`)})}},M={name:`Boarding pass, in airline colours`,args:{background:`#ffad00`,color:`#00224a`},async play({canvasElement:e}){let a=await d(e,`mg-boarding-pass`),f=o(a).querySelector(`.flight`);await k(getComputedStyle(f).backgroundColor).toBe(`rgb(255, 173, 0)`),await k(getComputedStyle(a).color).toBe(`rgb(0, 34, 74)`)}},N={name:`Boarding pass, without optional data`,tags:[`test-only`],args:{from:`DUS`,fromName:void 0,to:void 0,toName:void 0,flight:void 0,date:`kein Datum`},async play({canvasElement:e}){let a=await d(e,`mg-boarding-pass`),f=o(a),n=f.querySelectorAll(`abbr`);await k(n).toHaveLength(1),await k(n[0]).not.toHaveAttribute(`title`),await k(f.querySelector(`.flight-number`)).toBeNull(),await k(f.querySelector(`time`)).toBeNull(),await k(f.querySelector(`.passenger`)).toHaveTextContent(`Marc Görtz`)}},P=[`BoardingPassStory`,`AirlineBoardingPassStory`,`MinimalBoardingPassStory`]})))()}F();export{M as AirlineBoardingPassStory,j as BoardingPassStory,N as MinimalBoardingPassStory,P as __namedExportsOrder,A as default};