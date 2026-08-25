import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './main';
import { calculators } from './data/calculators';
import { projects } from './data/projects';

const categories=['construccion','pintura','pisos','ceramicas','hormigon','cemento','mamposteria','techos','jardin','hogar','materiales','costos','conversiones','guias'];
const guideList=Object.values(projects).map(x=>x.guide);

export const routes=[
  '/', '/calculadoras',
  ...calculators.map(x=>`/${x.slug}`),
  ...guideList.map(x=>`/guias/${x.slug}`),
  ...categories.map(x=>`/${x}`)
];

export function metadata(path:string){
  const tool=calculators.find(x=>`/${x.slug}`===path);
  if(tool)return {title:`${tool.seo?.title??tool.name} | CalculaHogar`,description:tool.seo?.description??tool.description,schema:{'@context':'https://schema.org','@type':'FAQPage',mainEntity:tool.faqs.map(x=>({'@type':'Question',name:x.question,acceptedAnswer:{'@type':'Answer',text:x.answer}}))}};
  const guide=guideList.find(x=>`/guias/${x.slug}`===path);
  if(guide)return {title:`${guide.title} | CalculaHogar`,description:guide.description,schema:{'@context':'https://schema.org','@type':'Article',headline:guide.title,description:guide.description}};
  if(path==='/')return {title:'Calculadoras para hogar, construcción y remodelación | CalculaHogar',description:'Calculadoras simples para pintura, cerámica, hormigón, pisos y tus proyectos del hogar.',schema:{'@context':'https://schema.org','@type':'WebSite',name:'CalculaHogar'}};
  if(path==='/calculadoras')return {title:'Calculadoras de construcción y hogar | CalculaHogar',description:'Todas las calculadoras gratuitas para planificar materiales y costos de tus proyectos.'};
  const name=path.slice(1).replaceAll('-',' ');
  return {title:`${name.charAt(0).toUpperCase()+name.slice(1)}: guías y calculadoras | CalculaHogar`,description:`Recursos prácticos de ${name} para tus proyectos del hogar.`};
}

export function render(path:string){return renderToString(<StaticRouter location={path}><App/></StaticRouter>)};
