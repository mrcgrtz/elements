import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a,f as n,n as f,p,r,s,u}from"./iframe-W4MwvLLe.js";import{a as m,i,n as g,r as d,t}from"./define-DxRgFB6f.js";import{a as l,c,n as h,o,r as _,s as v,t as y}from"./date-formats-CgdH9pxx.js";import{i as b,n as x,r as S,t as C}from"./date-time-converter-BkNZCMCC.js";var w,T,E,D,O;function k(){return(k=e((()=>{f(),c(),b(),_(),x(),g(),w=e=>{switch(Number(e)){case 0:case 1:case 2:case 3:return`Nachts am`;case 4:case 5:case 6:return`Verdammt früh am Morgen des`;case 7:case 8:case 9:return`Morgens am`;case 10:return`Am frühen Vormittag des`;case 11:return`Vormittags am`;case 12:case 13:return`Zur Mittagszeit am`;case 14:return`Am frühen Nachmittag des`;case 15:case 16:return`Nachmittags am`;case 17:return`Am späten Nachmittag des`;case 18:case 19:return`Am frühen Abend des`;case 20:case 21:return`Abends am`;case 22:return`Spätabends am`;default:return`Kurz vor Mitternacht am`}},T=e=>e*30,E=e=>e*6,D=e=>a=>{try{return v(e,a,{locale:S})}catch{}},O=class extends r{static{this.properties={dateTime:{attribute:`datetime`,converter:C}}}static{this.styles=u`
		time {
			font-family: var(--font, system-ui);
			font-size: 0.75rem;
			line-height: 1.5;
			color: var(
				--muted,
				light-dark(
					oklab(54.718% -0.0021 -0.0103),
					oklch(69% 0.0144 95.32deg)
				)
			);
			white-space: nowrap;
		}

		svg {
			margin-inline-end: 0.75ex;
			inline-size: 1em;
			block-size: 1em;
			vertical-align: -2px;
			fill: currentcolor;
		}
	`}render(){let e=D(this.dateTime);if(e(`H`)===void 0||e(`m`)===void 0)return a;let n=Number(e(`H`)),f=Number(e(`m`));return s`
			<time
				part="time"
				datetime=${e(l)}
				title=${`${e(h)}, der ${e(y)} um ${e(o)} Uhr`}
				><svg
					xmlns="http://www.w3.org/2000/svg"
					width="12"
					height="12"
					viewBox="0 0 12 12"
					aria-hidden="true"
				>
					<title>${e(o)} Uhr</title>
					<circle
						cx="6"
						cy="6"
						r="5.425"
						stroke="currentColor"
						stroke-width="1.15"
						fill="none"
					/>
					<line
						x1="6"
						y1="6"
						x2="6"
						y2="4"
						stroke="currentColor"
						stroke-linecap="round"
						stroke-width="1.35"
						fill="none"
						transform=${`rotate(${T(n)} 6 6)`}
					/>
					<line
						x1="6"
						y1="6"
						x2="6"
						y2="2.5"
						stroke="currentColor"
						stroke-linecap="round"
						stroke-width="1.35"
						fill="none"
						transform=${`rotate(${E(f)} 6 6)`}
					/></svg
				>${w(e(`H`))} ${e(y)}</time
			>
		`}},t(`mg-date-time`,O)})))()}var A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{n(),f(),i(),k(),p(),{expect:A}=__STORYBOOK_MODULE_TEST__,j={title:`Design System/Components`,component:`mg-date-time`,argTypes:{dateTime:{control:`date`}},args:{dateTime:new Date},render:({dateTime:e})=>s`<mg-date-time .dateTime=${e}></mg-date-time>`},M=e=>m(e).querySelector(`time`),N=e=>m(e).textContent.replaceAll(RegExp(`\\s+`,`gv`),` `).trim(),P={name:`Date and time`,async play({canvasElement:e}){let a=await d(e,`mg-date-time`);await A(a).toBeInstanceOf(O),await A(M(a)).toBeVisible()}},F={name:`Date and time, fixed`,tags:[`test-only`],args:{dateTime:new Date(1999,3,17,22,11,18)},async play({canvasElement:e}){let a=await d(e,`mg-date-time`),n=M(a);await A(n).toHaveAttribute(`datetime`,`1999-04-17T22:11:18`),await A(n).toHaveAttribute(`title`,`Samstag, der 17. April 1999 um 22:11 Uhr`),await A(N(a)).toBe(`22:11 Uhr Spätabends am 17. April 1999`);let[f,p]=n.querySelectorAll(`line`);await A(f).toHaveAttribute(`transform`,`rotate(660 6 6)`),await A(p).toHaveAttribute(`transform`,`rotate(66 6 6)`)}},I={name:`Date and time, invalid`,tags:[`test-only`],args:{dateTime:new Date(`invalid date`)},async play({canvasElement:e}){let a=await d(e,`mg-date-time`);await A(M(a)).toBeNull()}},L={name:`Date and time, from attribute`,tags:[`test-only`],render:()=>s`<mg-date-time datetime="1999-04-17T22:11:18"></mg-date-time>`,async play({canvasElement:e,step:a}){let n=await d(e,`mg-date-time`);await a(`parses a date string`,async()=>{await A(n.dateTime).toEqual(new Date(1999,3,17,22,11,18)),await A(M(n)).toHaveAttribute(`datetime`,`1999-04-17T22:11:18`)}),await a(`parses a timestamp`,async()=>{n.setAttribute(`datetime`,`924379878000`),await n.updateComplete,await A(n.dateTime).toBe(924379878e3),await A(M(n)).not.toBeNull()}),await a(`ignores an empty value`,async()=>{n.setAttribute(`datetime`,``),await n.updateComplete,await A(n.dateTime).toBeUndefined(),await A(M(n)).toBeNull()}),await a(`ignores a missing value`,async()=>{n.removeAttribute(`datetime`),await n.updateComplete,await A(n.dateTime).toBeUndefined(),await A(M(n)).toBeNull()})}},R=[...Array.from({length:4},()=>`Nachts am`),...Array.from({length:3},()=>`Verdammt früh am Morgen des`),...Array.from({length:3},()=>`Morgens am`),`Am frühen Vormittag des`,`Vormittags am`,...Array.from({length:2},()=>`Zur Mittagszeit am`),`Am frühen Nachmittag des`,...Array.from({length:2},()=>`Nachmittags am`),`Am späten Nachmittag des`,...Array.from({length:2},()=>`Am frühen Abend des`),...Array.from({length:2},()=>`Abends am`),`Spätabends am`,`Kurz vor Mitternacht am`],z={name:`Date and time, on different times of the day`,tags:[`test-only`],args:{dateTime:new Date(2020,1,12,0,0,0)},async play({canvasElement:e,step:a}){let n=await d(e,`mg-date-time`);for(let[e,f]of R.entries())await a(`renders a text for ${e} o’clock`,async()=>{n.dateTime=new Date(2020,1,12,e,0,0),await n.updateComplete;let a=`${String(e).padStart(2,`0`)}:00 Uhr`;await A(N(n)).toBe(`${a} ${f} 12. Februar 2020`)})}},B=[`DateTimeStory`,`FixedDateTimeStory`,`InvalidDateTimeStory`,`AttributeDateTimeStory`,`TimesOfDayStory`]})))()}V();export{L as AttributeDateTimeStory,P as DateTimeStory,F as FixedDateTimeStory,I as InvalidDateTimeStory,z as TimesOfDayStory,B as __namedExportsOrder,j as default};