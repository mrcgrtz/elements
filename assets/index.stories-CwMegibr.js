import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,n,r,s as i,u as a}from"./iframe-maK0uxLH.js";import{a as o,i as s,n as c,r as l,t as u}from"./define-DxFb6Pp_.js";import{a as d,c as f,n as p,o as m,r as h,s as g,t as _}from"./date-formats-DaRsm3Hx.js";import{i as v,n as y,r as b,t as x}from"./date-time-converter-AZPQNVpw.js";var S,C,w,T,E;function D(){return(D=e((()=>{n(),f(),v(),h(),y(),c(),S=e=>{switch(Number(e)){case 0:case 1:case 2:case 3:return`Nachts am`;case 4:case 5:case 6:return`Verdammt früh am Morgen des`;case 7:case 8:case 9:return`Morgens am`;case 10:return`Am frühen Vormittag des`;case 11:return`Vormittags am`;case 12:case 13:return`Zur Mittagszeit am`;case 14:return`Am frühen Nachmittag des`;case 15:case 16:return`Nachmittags am`;case 17:return`Am späten Nachmittag des`;case 18:case 19:return`Am frühen Abend des`;case 20:case 21:return`Abends am`;case 22:return`Spätabends am`;default:return`Kurz vor Mitternacht am`}},C=e=>e*30,w=e=>e*6,T=e=>t=>{try{return g(e,t,{locale:b})}catch{return}},E=class extends r{static{this.properties={dateTime:{attribute:`datetime`,converter:x}}}static{this.styles=a`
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
	`}render(){let e=T(this.dateTime);if(e(`H`)===void 0||e(`m`)===void 0)return t;let n=Number(e(`H`)),r=Number(e(`m`));return i`
			<time
				part="time"
				datetime=${e(d)}
				title=${`${e(p)}, der ${e(_)} um ${e(m)} Uhr`}
				><svg
					xmlns="http://www.w3.org/2000/svg"
					width="12"
					height="12"
					viewBox="0 0 12 12"
					aria-hidden="true"
				>
					<title>${e(m)} Uhr</title>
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
						transform=${`rotate(${C(n)} 6 6)`}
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
						transform=${`rotate(${w(r)} 6 6)`}
					/></svg
				>${S(e(`H`))} ${e(_)}</time
			>
		`}},u(`mg-date-time`,E)})))()}var O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{n(),s(),D(),{expect:O}=__STORYBOOK_MODULE_TEST__,k={title:`Design System/Components`,component:`mg-date-time`,argTypes:{dateTime:{control:`date`}},args:{dateTime:new Date},render:({dateTime:e})=>i`<mg-date-time .dateTime=${e}></mg-date-time>`},A=e=>o(e).querySelector(`time`),j=e=>o(e).textContent.replaceAll(RegExp(`\\s+`,`gv`),` `).trim(),M={name:`Date and time`,async play({canvasElement:e}){let t=await l(e,`mg-date-time`);await O(t).toBeInstanceOf(E),await O(A(t)).toBeVisible()}},N={name:`Date and time, fixed`,tags:[`test-only`],args:{dateTime:new Date(1999,3,17,22,11,18)},async play({canvasElement:e}){let t=await l(e,`mg-date-time`),n=A(t);await O(n).toHaveAttribute(`datetime`,`1999-04-17T22:11:18`),await O(n).toHaveAttribute(`title`,`Samstag, der 17. April 1999 um 22:11 Uhr`),await O(j(t)).toBe(`22:11 Uhr Spätabends am 17. April 1999`);let[r,i]=n.querySelectorAll(`line`);await O(r).toHaveAttribute(`transform`,`rotate(660 6 6)`),await O(i).toHaveAttribute(`transform`,`rotate(66 6 6)`)}},P={name:`Date and time, invalid`,tags:[`test-only`],args:{dateTime:new Date(`invalid date`)},async play({canvasElement:e}){let t=await l(e,`mg-date-time`);await O(A(t)).toBeNull()}},F={name:`Date and time, from attribute`,tags:[`test-only`],render:()=>i`<mg-date-time datetime="1999-04-17T22:11:18"></mg-date-time>`,async play({canvasElement:e,step:t}){let n=await l(e,`mg-date-time`);await t(`parses a date string`,async()=>{await O(n.dateTime).toEqual(new Date(1999,3,17,22,11,18)),await O(A(n)).toHaveAttribute(`datetime`,`1999-04-17T22:11:18`)}),await t(`parses a timestamp`,async()=>{n.setAttribute(`datetime`,`924379878000`),await n.updateComplete,await O(n.dateTime).toBe(924379878e3),await O(A(n)).not.toBeNull()}),await t(`ignores an empty value`,async()=>{n.setAttribute(`datetime`,``),await n.updateComplete,await O(n.dateTime).toBeUndefined(),await O(A(n)).toBeNull()}),await t(`ignores a missing value`,async()=>{n.removeAttribute(`datetime`),await n.updateComplete,await O(n.dateTime).toBeUndefined(),await O(A(n)).toBeNull()})}},I=[...Array.from({length:4},()=>`Nachts am`),...Array.from({length:3},()=>`Verdammt früh am Morgen des`),...Array.from({length:3},()=>`Morgens am`),`Am frühen Vormittag des`,`Vormittags am`,...Array.from({length:2},()=>`Zur Mittagszeit am`),`Am frühen Nachmittag des`,...Array.from({length:2},()=>`Nachmittags am`),`Am späten Nachmittag des`,...Array.from({length:2},()=>`Am frühen Abend des`),...Array.from({length:2},()=>`Abends am`),`Spätabends am`,`Kurz vor Mitternacht am`],L={name:`Date and time, on different times of the day`,tags:[`test-only`],args:{dateTime:new Date(2020,1,12,0,0,0)},async play({canvasElement:e,step:t}){let n=await l(e,`mg-date-time`);for(let[e,r]of I.entries())await t(`renders a text for ${e} o’clock`,async()=>{n.dateTime=new Date(2020,1,12,e,0,0),await n.updateComplete;let t=`${String(e).padStart(2,`0`)}:00 Uhr`;await O(j(n)).toBe(`${t} ${r} 12. Februar 2020`)})}},R=[`DateTimeStory`,`FixedDateTimeStory`,`InvalidDateTimeStory`,`AttributeDateTimeStory`,`TimesOfDayStory`]})))()}z();export{F as AttributeDateTimeStory,M as DateTimeStory,N as FixedDateTimeStory,P as InvalidDateTimeStory,L as TimesOfDayStory,R as __namedExportsOrder,k as default};