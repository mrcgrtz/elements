import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,n,r,s as i,u as a}from"./iframe-maK0uxLH.js";import{r as o,t as s}from"./style-map-77xa1z22.js";import{a as c,i as l,n as u,r as d,t as f}from"./define-DxFb6Pp_.js";import{r as p,t as m}from"./if-defined-2i-BUdP3.js";import{c as h,i as g,r as _,s as v}from"./date-formats-DaRsm3Hx.js";import{i as y,n as b,r as x,t as S}from"./date-time-converter-AZPQNVpw.js";var C,w,T;function E(){return(E=e((()=>{n(),m(),h(),y(),_(),b(),u(),C=e=>{try{return{iso:v(e,g),display:v(e,`dd. MMM yyyy`,{locale:x})}}catch{return}},w=e=>e!==void 0&&e!==``,T=class extends r{static{this.properties={from:{type:String},fromName:{type:String,attribute:`from-name`},to:{type:String},toName:{type:String,attribute:`to-name`},flight:{type:String},date:{converter:S},passenger:{type:String},label:{type:String}}}static{this.styles=a`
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
	`}constructor(){super(),this.passenger=`Marc Görtz`,this.label=`Boarding Pass`}renderAirport(e,n){return w(e)?i`<abbr title=${p(n)}>${e.toUpperCase()}</abbr>`:t}render(){let e=C(this.date);return i`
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
					${w(this.flight)?i`<li class="flight-number">
									<strong>Flug</strong>
									<span>${this.flight}</span>
								</li>`:t}
					${e?i`<li class="date">
									<strong>Datum</strong>
									<time datetime=${e.iso}
										>${e.display}</time
									>
								</li>`:t}
				</ul>
			</aside>
		`}},f(`mg-boarding-pass`,T)})))()}var D,O,k,A,j,M;function N(){return(N=e((()=>{n(),s(),l(),E(),{expect:D}=__STORYBOOK_MODULE_TEST__,O={title:`Features/Boarding Pass`,component:`mg-boarding-pass`,args:{from:`dus`,fromName:`Düsseldorf International`,to:`MUC`,toName:`Flughafen München`,flight:`LH 2015`,date:`2026-11-28T07:15:00`,passenger:`Marc Görtz`},argTypes:{background:{control:`color`},color:{control:`color`}},render:({from:e,fromName:n,to:r,toName:a,flight:s,date:c,passenger:l,background:u,color:d})=>i`
		<mg-boarding-pass
			style=${o({"--boarding-pass-background":u,"--boarding-pass-color":d})}
			from=${e??t}
			from-name=${n??t}
			to=${r??t}
			to-name=${a??t}
			flight=${s??t}
			date=${c??t}
			passenger=${l}
		>
			<svg slot="logo" viewBox="0 0 24 24" aria-hidden="true">
				<circle cx="12" cy="12" r="10" />
			</svg>
		</mg-boarding-pass>
	`},k={name:`Boarding pass`,async play({canvasElement:e,step:t}){let n=await d(e,`mg-boarding-pass`),r=c(n);await D(n).toBeInstanceOf(T),await D(r.querySelector(`aside`)).toHaveAccessibleName(`Boarding Pass`),await t(`renders the route`,async()=>{let[e,t]=r.querySelectorAll(`abbr`);await D(e).toHaveTextContent(`DUS`),await D(e).toHaveAttribute(`title`,`Düsseldorf International`),await D(t).toHaveTextContent(`MUC`),await D(t).toHaveAttribute(`title`,`Flughafen München`),await D(r.querySelector(`svg[role="img"]`)).toHaveAccessibleName(`nach`)}),await t(`renders the flight data`,async()=>{await D(r.querySelector(`.passenger`)).toHaveTextContent(`Passagier Marc Görtz`),await D(r.querySelector(`.flight-number`)).toHaveTextContent(`Flug LH 2015`),await D(r.querySelector(`time`)).toHaveAttribute(`datetime`,`2026-11-28`),await D(r.querySelector(`time`)).toHaveTextContent(`28. Nov. 2026`)})}},A={name:`Boarding pass, in airline colours`,args:{background:`#ffad00`,color:`#00224a`},async play({canvasElement:e}){let t=await d(e,`mg-boarding-pass`),n=c(t).querySelector(`.flight`);await D(getComputedStyle(n).backgroundColor).toBe(`rgb(255, 173, 0)`),await D(getComputedStyle(t).color).toBe(`rgb(0, 34, 74)`)}},j={name:`Boarding pass, without optional data`,tags:[`test-only`],args:{from:`DUS`,fromName:void 0,to:void 0,toName:void 0,flight:void 0,date:`kein Datum`},async play({canvasElement:e}){let t=await d(e,`mg-boarding-pass`),n=c(t),r=n.querySelectorAll(`abbr`);await D(r).toHaveLength(1),await D(r[0]).not.toHaveAttribute(`title`),await D(n.querySelector(`.flight-number`)).toBeNull(),await D(n.querySelector(`time`)).toBeNull(),await D(n.querySelector(`.passenger`)).toHaveTextContent(`Marc Görtz`)}},M=[`BoardingPassStory`,`AirlineBoardingPassStory`,`MinimalBoardingPassStory`]})))()}N();export{A as AirlineBoardingPassStory,k as BoardingPassStory,j as MinimalBoardingPassStory,M as __namedExportsOrder,O as default};