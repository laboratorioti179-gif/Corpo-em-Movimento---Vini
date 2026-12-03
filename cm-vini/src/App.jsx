import React, { useEffect, useRef, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Bell, MessageCircle, TrendingUp, UserRound, Send, ArrowLeft, Check, Plus, LoaderCircle, Dumbbell, RefreshCw, Utensils, Camera, RotateCcw, CalendarDays, LogOut, ShieldCheck, Users, Search, Activity, BarChart3, Eye, X, CreditCard, Trophy, Home as HomeIcon, ChevronLeft, ChevronRight } from 'lucide-react';

// Mantém a interface em português e sinaliza aos tradutores que não devem alterá-la.
// Executado antes da montagem do React; o index.html também deve conter essas diretivas.
function configurarIdiomaDaPagina() {
  if (typeof document === 'undefined') return;
  const html = document.documentElement;
  html.setAttribute('lang', 'pt-BR');
  html.setAttribute('translate', 'no');
  html.classList.add('notranslate');
  const root = document.getElementById('root');
  if (root) {
    root.setAttribute('translate', 'no');
    root.classList.add('notranslate');
  }
  const head = document.head;
  if (head) {
    let meta = head.querySelector('meta[name="google"][content="notranslate"], meta[name="google"][value="notranslate"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'google');
      meta.setAttribute('content', 'notranslate');
      head.appendChild(meta);
    } else {
      meta.setAttribute('content', 'notranslate');
    }
  }
}
configurarIdiomaDaPagina();

// A chave anon/publishable é pública. Nunca coloque service_role ou OPENAI_API_KEY aqui.
const URL = import.meta.env.VITE_SUPABASE_URL || 'https://jaujldyuelyhsqyxyerc.supabase.co';
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImphdWpsZHl1ZWx5aHNxeXh5ZXJjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE5NTU5NDEsImV4cCI6MjA4NzUzMTk0MX0.YluXKJHl0rfJAiwyoN8tFfJIDfeHB_CwV-oFdaLwkvw';
const supabase = createClient(URL, KEY, { auth: { persistSession:true, autoRefreshToken:true, detectSessionInUrl:true } });
const LOGO = '/logo_cm_semfundo.png';
const suggestions = ['Quero criar uma rotina', 'Estou sem motivação', 'Como melhorar meus hábitos?'];
const DAILY = [{key:'movimento',label:'Movimentei meu corpo'},{key:'sono',label:'Cuidei do meu descanso'},{key:'rotina',label:'Mantive minha rotina'}];
const daysOfWeek=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const weekMonday=(value=new Date())=>{const d=new Date(value);d.setHours(12,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');};
const localDate=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const weekdayIndex=(s)=>{const n=String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();return ['domingo','segunda','terca','quarta','quinta','sexta','sabado'].findIndex(x=>n.includes(x));};

export default function App(){
 const [session,setSession]=useState(null),[boot,setBoot]=useState(true),[bootError,setBootError]=useState(''),[passwordRecovery,setPasswordRecovery]=useState(false),[role,setRole]=useState(null),[tab,setTab]=useState('inicio');
 const userId=session?.user?.id;
 useEffect(()=>{let alive=true;const {data:{subscription}}=supabase.auth.onAuthStateChange((event,next)=>{if(!alive)return;setSession(next);if(event==='PASSWORD_RECOVERY')setPasswordRecovery(true);if(event==='SIGNED_OUT'){setRole(null);setTab('inicio');setPasswordRecovery(false);}});(async()=>{try{const {data,error}=await supabase.auth.getSession();if(error)throw error;if(alive)setSession(data.session);}catch(e){if(alive)setBootError('Não foi possível verificar sua sessão.');}finally{if(alive)setBoot(false);}})();return()=>{alive=false;subscription.unsubscribe();};},[]);
 useEffect(()=>{if(!userId){setRole(null);return;}let active=true;setRole(null);setTab('inicio');(async()=>{try{const {data:admin,error:ae}=await supabase.rpc('cm_is_admin');if(ae)throw ae;let kind='admin';if(admin!==true){const {data:access,error:be}=await supabase.rpc('cm_beta_status');if(be||!['normal','beta','bloqueado'].includes(access))throw new Error('Acesso indisponível');kind=access==='beta'?'aluno':'bloqueado';}if(active)setRole({id:userId,kind});}catch(e){if(active)setRole({id:userId,kind:'erro'});}})();return()=>{active=false;};},[userId]);
 const signOut=async()=>{const {error}=await supabase.auth.signOut();if(error)setBootError('Não foi possível sair da conta.');};
 return <div className="cm-premium-app min-h-[100dvh] bg-[#090A0C] text-[#F2F3F4] flex justify-center" lang="pt-BR" translate="no">
 <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap'); .cm-premium-app{font-family:'DM Sans',system-ui,sans-serif}.cm-premium-app h1,.cm-premium-app h2,.cm-premium-app h3,.cm-premium-app h4{font-family:'Manrope','DM Sans',system-ui,sans-serif}`}</style>
 <div className="w-full max-w-[560px] h-[100dvh] flex flex-col bg-[#111316] border-x border-[#30353A]"><header className="relative flex items-center px-5 py-3 gap-3 border-b border-[#30353A] bg-[#111316] min-h-[72px] shrink-0"><img src={LOGO} alt="Corpo em Movimento" className="w-11 h-11 object-contain"/><div className="flex-1 min-w-0"><h1 className="font-semibold tracking-tight text-[15px]">Corpo Em Movimento</h1><p className="text-[#A3A8AD] text-xs mt-0.5">{role?.kind==='admin'?'Administração':({inicio:'Seu resumo diário',chat:'Atendimento',treino:'Seu treino',dieta:'Sua alimentação',evolucao:'Sua evolução',planos:'Planos e assinatura',perfil:'Seu perfil',questionario:'Sua anamnese'}[tab]||'Seu espaço')}</p></div>{role?.id===userId&&role?.kind==='aluno'&&<CMNotificacoes key={userId} onNavigate={setTab}/>}{role?.id===userId&&role?.kind==='aluno'&&<button type="button" className="w-10 h-10 grid place-items-center rounded-full border border-[#434A50] text-[#D8B46B]" aria-label="Abrir perfil" onClick={()=>setTab(tab==='perfil'?'inicio':'perfil')}><UserRound size={20}/></button>}</header>
 {boot?<div className="flex-1 grid place-items-center"><LoaderCircle className="animate-spin text-[#D8B46B]"/></div>:bootError?<main className="p-6"><p role="alert">{bootError}</p><button className="underline mt-4" onClick={()=>window.location.reload()}>Tentar novamente</button></main>:passwordRecovery?<AuthScreen recoveryMode onFinishRecovery={()=>setPasswordRecovery(false)}/>:!session?<AuthScreen/>:role?.id!==userId?<div className="flex-1 grid place-items-center"><LoaderCircle className="animate-spin text-[#D8B46B]"/></div>:role.kind==='admin'?<AdminScreen key={userId} userId={userId} onSignOut={signOut}/>:role.kind==='aluno'?<CMBetaShell key={userId} tab={tab} setTab={setTab} email={session.user.email} onSignOut={signOut}/>:<main className="p-6 space-y-4"><p>{role.kind==='erro'?'Não foi possível verificar seu acesso. Atualize a página.':'Seu acesso ainda não foi autorizado. Entre em contato com a equipe.'}</p><button type="button" className="underline text-[#D8B46B]" onClick={signOut}>Sair</button></main>}
 </div></div>;
}

function AuthScreen({recoveryMode=false,onFinishRecovery=()=>{}}){
const [mode,setMode]=useState(recoveryMode?'update':'login');
const [name,setName]=useState('');
const [email,setEmail]=useState('');
const [password,setPassword]=useState('');
const [confirm,setConfirm]=useState('');
const [busy,setBusy]=useState(false);
const [error,setError]=useState('');
const [info,setInfo]=useState('');
useEffect(()=>{if(recoveryMode)setMode('update');},[recoveryMode]);

async function submit(e){
e.preventDefault();setError('');setInfo('');
if(mode==='register' && !name.trim()){setError('Informe seu nome.');return;}
if(['register','update'].includes(mode) && password.length<8){setError('A senha precisa ter pelo menos 8 caracteres.');return;}
if(['register','update'].includes(mode) && password!==confirm){setError('As senhas não coincidem.');return;}
setBusy(true);
try{
if(mode==='login'){
const {error:e}=await supabase.auth.signInWithPassword({email:email.trim(),password});
if(e)throw e;
}else if(mode==='register'){
const {data,error:e}=await supabase.auth.signUp({email:email.trim(),password,options:{data:{full_name:name.trim()}}});
if(e)throw e;
if(!data.session)setInfo('Conta criada. Verifique sua caixa de entrada para concluir o cadastro.');
}else if(mode==='forgot'){
const {error:e}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin});
if(e)throw e;
setInfo('Se o e-mail estiver cadastrado, você receberá um link de recuperação.');
}else{
const {error:e}=await supabase.auth.updateUser({password});
if(e)throw e;
setInfo('Senha alterada com sucesso.');
setPassword('');setConfirm('');onFinishRecovery();
}
}catch(err){setError(err.message||'Não foi possível concluir a operação.');}
finally{setBusy(false);}
}
const field='w-full rounded-lg border border-[#434A50] bg-[#212529] px-4 py-3 text-[#F2F3F4] outline-none focus:border-[#D8B46B]';
function switchMode(next){setMode(next);setError('');setInfo('');setPassword('');setConfirm('');}
return <main className="flex-1 overflow-y-auto px-6 py-6 flex flex-col justify-center">
<div className="mx-auto w-full max-w-sm">
<img src={LOGO} alt="Corpo Em Movimento" className="h-20 w-20 object-contain mx-auto mb-5"/>
<h2 className="text-center text-2xl font-semibold">{mode==='login'?'Bem-vindo de volta':mode==='register'?'Crie sua conta':mode==='forgot'?'Recuperar senha':'Definir nova senha'}</h2>
<p className="text-center text-sm text-[#A3A8AD] mt-2 mb-7">{mode==='register'?'Comece sua jornada com um acesso só seu.':mode==='login'?'Entre para continuar sua jornada.':'Siga as instruções para recuperar o acesso.'}</p>
<form onSubmit={submit} className="space-y-4">
{mode==='register'&&<label className="block text-sm">Nome completo<input className={field+' mt-2'} required value={name} onChange={e=>setName(e.target.value)} autoComplete="name"/></label>}
{mode!=='update'&&<label className="block text-sm">E-mail<input className={field+' mt-2'} type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label>}
{!['forgot'].includes(mode)&&<label className="block text-sm">{mode==='update'?'Nova senha':'Senha'}<input className={field+' mt-2'} type="password" required minLength={mode==='login'?1:8} value={password} onChange={e=>setPassword(e.target.value)} autoComplete={mode==='login'?'current-password':'new-password'}/></label>}
{['register','update'].includes(mode)&&<label className="block text-sm">Confirmar senha<input className={field+' mt-2'} type="password" required value={confirm} onChange={e=>setConfirm(e.target.value)} autoComplete="new-password"/></label>}
{error&&<p role="alert" className="text-sm text-red-200">{error}</p>}
{info&&<p role="status" className="text-sm text-[#D8B46B]">{info}</p>}
<button disabled={busy} type="submit" className="w-full rounded-lg bg-[#D8B46B] text-[#0E1012] font-semibold p-3 disabled:opacity-50">{busy?'Aguarde...':mode==='login'?'Entrar':mode==='register'?'Criar conta':mode==='forgot'?'Enviar link':'Salvar nova senha'}</button>
</form>
{mode==='login'&&<><button className="block text-sm text-[#D8B46B] mx-auto mt-5" onClick={()=>switchMode('forgot')}>Esqueci minha senha</button><p className="text-center text-sm mt-6">Ainda não tem conta? <button className="text-[#D8B46B] font-semibold" onClick={()=>switchMode('register')}>Cadastre-se</button></p></>}
{mode==='register'&&<p className="text-center text-sm mt-6">Já tem uma conta? <button className="text-[#D8B46B] font-semibold" onClick={()=>switchMode('login')}>Entrar</button></p>}
{mode==='forgot'&&<button className="block text-sm text-[#D8B46B] mx-auto mt-6" onClick={()=>switchMode('login')}>Voltar para login</button>}
</div>

  </main>;
}

const INITIAL_ANSWERS = {
idade:'',altura_cm:'',peso_atual:'',genero:'',objetivo:'',meta_peso:'',
experiencia_musculacao:'',tempo_experiencia_meses:'',nivel_atividade:'',estrutura:'academia',
disponibilidade:[],tempo_treino_min:'',equipamentos:[],limitacoes_fisicas:'',
restricoes_alimentares:'',preferencias_alimentares:'',habitos_alimentares:'',termos_aceitos:false
};
const STEPS = ['Sobre você','Seu objetivo','Sua rotina','Saúde e alimentação','Confirmação'];
const FIELD = 'w-full rounded-lg border border-[#434A50] bg-[#212529] px-4 py-3 mt-2 text-[#F2F3F4] outline-none focus:border-[#D8B46B]';
function OnboardingScreen({userId,initial,onDone,onCancel}){
const [step,setStep]=useState(0);
const [answers,setAnswers]=useState(()=>({...INITIAL_ANSWERS,...(initial||{}),
disponibilidade:Array.isArray(initial?.disponibilidade)?initial.disponibilidade:[],
equipamentos:Array.isArray(initial?.equipamentos)?initial.equipamentos:[],
idade:initial?.idade??'',altura_cm:initial?.altura_cm??'',peso_atual:initial?.peso_atual??'',
meta_peso:initial?.meta_peso??'',tempo_treino_min:initial?.tempo_treino_min??'',
tempo_experiencia_meses:initial?.tempo_experiencia_meses??''}));
const [busy,setBusy]=useState(false);
const [error,setError]=useState('');
const set=(field,value)=>setAnswers(a=>({...a,[field]:value}));
const toggle=(field,value)=>setAnswers(a=>({...a,[field]:a[field].includes(value)?a[field].filter(v=>v!==value):[...a[field],value]}));
const options=(field,items)=><div className="flex flex-wrap gap-2 mt-3">{items.map(item=><button key={item} type="button" onClick={()=>toggle(field,item)} className={`rounded-lg px-3 py-2 text-sm border ${answers[field].includes(item)?'bg-[#D8B46B] text-[#0B291B] border-[#D8B46B]':'bg-[#212529] border-[#434A50]'}`}>{item}</button>)}</div>;
const dropdown=(field,items,label)=><label className="block text-sm mt-4">{label}<select required value={answers[field]} onChange={e=>set(field,e.target.value)} className={FIELD}><option value="">Selecione</option>{items.map(x=><option key={x} value={x}>{x}</option>)}</select></label>;
const number=(field,label,min,max,stepValue='1')=><label className="block text-sm mt-4">{label}<input type="number" inputMode="decimal" min={min} max={max} step={stepValue} value={answers[field]} onChange={e=>set(field,e.target.value)} className={FIELD}/></label>;
const textarea=(field,label,placeholder)=><label className="block text-sm mt-4">{label}<textarea rows={3} value={answers[field]||''} onChange={e=>set(field,e.target.value)} placeholder={placeholder} className={FIELD+' resize-none'}/></label>;
function validate(){
if(step===0 && (!answers.idade || +answers.idade<18 || +answers.idade>100 || +answers.altura_cm<90 || +answers.altura_cm>240 || +answers.peso_atual<25 || +answers.peso_atual>350)) return 'Preencha idade (18 a 100), altura (90 a 240 cm) e peso (25 a 350 kg).';
if(step===1 && (!answers.objetivo || !answers.experiencia_musculacao))return 'Selecione seu objetivo e nível de experiência.';
if(step===1 && (answers.tempo_experiencia_meses==='' || !Number.isInteger(Number(answers.tempo_experiencia_meses)) || Number(answers.tempo_experiencia_meses)<0 || Number(answers.tempo_experiencia_meses)>1200))return 'Informe há quantos meses você pratica musculação (0 a 1200).';
if(step===2 && (!answers.disponibilidade.length || !answers.tempo_treino_min || +answers.tempo_treino_min<15 || +answers.tempo_treino_min>180))return 'Informe os dias e a duração do treino (15 a 180 minutos).';
if(step===4 && !answers.termos_aceitos)return 'Leia e aceite o uso das respostas para personalização.';
return '';
}
async function next(){setError('');const err=validate();if(err){setError(err);return;}if(step<4){setStep(s=>s+1);return;}
setBusy(true);
try{
const numeric=k=>answers[k]===''?null:Number(answers[k]);
const payload={user_id:userId,genero:answers.genero||null,objetivo:answers.objetivo,
idade:numeric('idade'),altura_cm:numeric('altura_cm'),peso_atual:numeric('peso_atual'),meta_peso:numeric('meta_peso'),
experiencia_musculacao:answers.experiencia_musculacao,tempo_experiencia_meses:numeric('tempo_experiencia_meses'),nivel_atividade:answers.nivel_atividade||null,
estrutura:answers.estrutura,disponibilidade:answers.disponibilidade,tempo_treino_min:numeric('tempo_treino_min'),
equipamentos:answers.equipamentos,limitacoes_fisicas:answers.limitacoes_fisicas||null,
restricoes_alimentares:answers.restricoes_alimentares||null,
preferencias_alimentares:answers.preferencias_alimentares||null,
habitos_alimentares:answers.habitos_alimentares||null,termos_aceitos:true,
modalidade:'musculacao',onboarding_concluido:true,updated_at:new Date().toISOString()};
const query=initial?.id
? supabase.from('onboarding_respostas').update(payload).eq('id',initial.id).eq('user_id',userId)
: supabase.from('onboarding_respostas').insert(payload);
const {data,error:saveError}=await query.select('*').single();
if(saveError)throw saveError;
onDone(data);
}catch(e){setError('Não foi possível salvar: '+(e.message||'erro inesperado'));}
finally{setBusy(false);}
}
return <main className="flex-1 min-h-0 overflow-y-auto px-6 py-6">
<div className="max-w-sm mx-auto pb-6">
<div className="flex items-center justify-between text-xs text-[#A3A8AD]"><span>Seu perfil de treino</span><span>Etapa {step+1} de {STEPS.length}</span></div>
<div className="h-1.5 rounded-full bg-[#30353A] mt-3 mb-7"><div className="h-full rounded-full bg-[#D8B46B]" style={{width:`${(step+1)*20}%`}}/></div>
<h2 className="text-2xl font-semibold">{STEPS[step]}</h2>
<p className="text-sm text-[#A3A8AD] mt-2 mb-5">{step===0?'Vamos conhecer suas características.':step===1?'O que você deseja conquistar?':step===2?'Vamos adaptar o treino à sua disponibilidade.':step===3?'Estas respostas são opcionais e ajudam a identificar cuidados necessários.':'Confira as informações antes de finalizar.'}</p>
{step===0&&<>
{number('idade','Sua idade (anos)',18,100)}
{number('altura_cm','Sua altura (cm)',90,240,'0.1')}
{number('peso_atual','Seu peso atual (kg)',25,350,'0.1')}
{dropdown('genero',['Feminino','Masculino','Outro','Prefiro não informar'],'Gênero (opcional)')}
</>}
{step===1&&<>
{dropdown('objetivo',['Ganhar massa muscular','Emagrecer','Recomposição corporal','Melhorar força','Melhorar condicionamento'],'Objetivo principal')}
{dropdown('experiencia_musculacao',['Iniciante','Intermediário','Avançado'],'Experiência em musculação')}
{number('tempo_experiencia_meses','Há quantos meses você pratica musculação? (0 se nunca treinou)',0,1200)}
<p className="text-xs text-[#A3A8AD] mt-2">Informe o total aproximado de meses de prática. A classificação final dependerá da avaliação profissional.</p>
{dropdown('nivel_atividade',['Sedentário','Pouco ativo','Moderadamente ativo','Muito ativo'],'Nível atual de atividade (opcional)')}
{number('meta_peso','Meta de peso em kg (opcional)',25,350,'0.1')}
</>}
{step===2&&<>
{dropdown('estrutura',['academia','casa com equipamentos'],'Onde pretende treinar?')}
<p className="text-sm mt-5">Quais dias você tem disponíveis?</p>
{options('disponibilidade',['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'])}
{number('tempo_treino_min','Tempo disponível por treino (minutos)',15,180)}
<p className="text-sm mt-5">Equipamentos disponíveis (opcional)</p>
{options('equipamentos',['Máquinas','Halteres','Barra','Elásticos','Banco','Peso corporal'])}
</>}
{step===3&&<>
{textarea('limitacoes_fisicas','Lesões, dores ou limitações (opcional)','Se houver, descreva. Evite fornecer diagnósticos detalhados.')}
{textarea('restricoes_alimentares','Restrições alimentares (opcional)','Alergias ou alimentos que evita')}
{textarea('preferencias_alimentares','Preferências alimentares (opcional)','Alimentos que prefere ou não gosta')}
{textarea('habitos_alimentares','Rotina alimentar (opcional)','Como costuma organizar suas refeições?')}
<p className="text-xs text-[#A3A8AD] mt-4">O app não substitui orientação médica, de nutricionista ou de profissional de educação física.</p>
</>}
{step===4&&<>
<div className="bg-[#1B1E22] border border-[#30353A] p-4 rounded-lg text-sm space-y-2">
<p><strong>Objetivo:</strong> {answers.objetivo}</p><p><strong>Experiência:</strong> {answers.experiencia_musculacao}</p>
<p><strong>Tempo de prática:</strong> {answers.tempo_experiencia_meses} meses</p>
<p><strong>Local:</strong> {answers.estrutura}</p><p><strong>Dias:</strong> {answers.disponibilidade.join(', ')}</p>
<p><strong>Tempo:</strong> {answers.tempo_treino_min} min</p>
</div>
<label className="flex gap-3 mt-5 text-sm items-start"><input type="checkbox" checked={!!answers.termos_aceitos} onChange={e=>set('termos_aceitos',e.target.checked)} className="mt-1"/><span>Autorizo o armazenamento e uso das minhas respostas, incluindo as informações opcionais de saúde e alimentação, para personalizar minha experiência no aplicativo. Posso atualizá-las posteriormente.</span></label>
<p className="text-xs text-[#A3A8AD] mt-3">A geração de treino individualizado será habilitada após integração e validação dos protocolos profissionais.</p>
</>}
{error&&<p role="alert" className="mt-4 text-sm text-red-200">{error}</p>}
<div className="flex gap-3 mt-8">
{(step>0||onCancel)&&<button type="button" disabled={busy} onClick={()=>{if(step>0){setStep(s=>s-1);setError('');}else onCancel?.();}} className="px-5 py-3 border border-[#434A50] rounded-lg">Voltar</button>}
<button type="button" disabled={busy} onClick={next} className="flex-1 px-4 py-3 bg-[#D8B46B] text-[#0E1012] font-semibold rounded-lg disabled:opacity-50">{busy?'Salvando...':step===4?'Concluir questionário':'Continuar'}</button>
</div>
</div>

  </main>;
}

function ProfileScreen({profile,photoUrl,onboarding,session,userId,onSaved,onEditOnboarding,onBack,onSignOut}){
const [nome,setNome]=useState(profile?.nome||session?.user?.user_metadata?.full_name||'');
const [phone,setPhone]=useState(profile?.phone||'');
const [busy,setBusy]=useState(false);
const [error,setError]=useState('');
const [info,setInfo]=useState('');
useEffect(()=>{setNome(profile?.nome||session?.user?.user_metadata?.full_name||'');setPhone(profile?.phone||'');},[profile?.nome,profile?.phone,session?.user?.id]);
async function save(){
setBusy(true);setError('');setInfo('');
try{
if(!nome.trim())throw new Error('Informe seu nome.');
const {data,error}=await supabase.from('profiles').upsert({id:userId,nome:nome.trim(),email:session.user.email,phone:phone.trim()||null},{onConflict:'id'}).select('id,nome,email,phone,foto_url').single();
if(error)throw error;
onSaved(data);setInfo('Dados atualizados.');
}catch(e){setError(e.message||'Não foi possível salvar.');}
finally{setBusy(false);}
}
async function uploadPhoto(event){
const file=event.target.files?.[0];if(!file)return;
setError('');setInfo('');
if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>210241024){setError('Use JPG, PNG ou WebP de até 2 MB.');return;}
setBusy(true);
try{
const ext={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[file.type];
const path=`${userId}/avatar-${Date.now()}.${ext}`;
const {error:uploadError}=await supabase.storage.from('cm-avatars').upload(path,file,{contentType:file.type,upsert:false});
if(uploadError)throw uploadError;
const {data,error}=await supabase.from('profiles').upsert({id:userId,email:session.user.email,foto_url:path},{onConflict:'id'}).select('id,nome,email,phone,foto_url').single();
if(error)throw error;
onSaved(data);setInfo('Foto atualizada.');
}catch(e){setError(e.message||'Falha no envio da foto.');}
finally{setBusy(false);event.target.value='';}
}
return <main className="flex-1 overflow-y-auto px-6 py-6 space-y-5"><button onClick={onBack} className="text-[#D8B46B] text-sm flex gap-2 items-center"><ArrowLeft size={16}/> Voltar</button>
<h2 className="text-2xl font-semibold">Meu Perfil</h2><div className="flex flex-col items-center gap-3">
<div className="w-24 h-24 bg-[#133D2B] border border-[#4B545B] rounded-full overflow-hidden grid place-items-center">{photoUrl?<img src={photoUrl} alt="Foto de perfil" className="w-full h-full object-cover"/>:<UserRound size={43} className="text-[#D8B46B]"/>}</div>
<label className="border border-[#4B545B] rounded-lg text-sm px-4 py-2 text-[#D8B46B] flex gap-2 items-center cursor-pointer"><Camera size={16}/> Alterar foto<input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={uploadPhoto} disabled={busy}/></label>
</div><section className="rounded-lg bg-[#1B1E22] border border-[#30353A] p-4 space-y-3"><h3 className="font-semibold">Dados de cadastro</h3><label className="block text-sm">Nome<input value={nome} onChange={e=>setNome(e.target.value)} className="mt-1 w-full rounded-lg bg-[#14171A] border border-[#434A50] px-3 py-2"/></label><label className="block text-sm">E-mail<input readOnly value={session?.user?.email||''} className="mt-1 w-full rounded-lg bg-[#14171A] border border-[#434A50] px-3 py-2 opacity-70"/></label><label className="block text-sm">Telefone<input value={phone} onChange={e=>setPhone(e.target.value)} className="mt-1 w-full rounded-lg bg-[#14171A] border border-[#434A50] px-3 py-2"/></label><button onClick={save} disabled={busy} className="w-full rounded-lg bg-[#D8B46B] text-[#14171A] p-3 font-semibold disabled:opacity-50">{busy?'Salvando...':'Salvar meus dados'}</button></section>
<section className="rounded-lg bg-[#1B1E22] border border-[#30353A] p-4 space-y-2"><h3 className="font-semibold">Meu questionário</h3><p className="text-sm text-[#A3A8AD]">Objetivo: {onboarding?.objetivo||'Não definido'}</p><p className="text-sm text-[#A3A8AD]">Experiência: {onboarding?.experiencia_musculacao||'Não definido'} · {onboarding?.tempo_experiencia_meses != null ? `${onboarding.tempo_experiencia_meses} meses` : 'Tempo não informado'}</p><p className="text-sm text-[#A3A8AD]">Disponibilidade: {(onboarding?.disponibilidade||[]).join(', ')||'Não definida'}</p><button className="text-[#D8B46B] underline text-sm mt-3" onClick={onEditOnboarding}>Atualizar questionário</button></section>
{error&&<p role="alert" className="text-red-200 text-sm">{error}</p>}{info&&<p role="status" className="text-[#D8B46B] text-sm">{info}</p>}
<button onClick={onSignOut} className="flex items-center gap-2 border border-[#8D6653] text-[#F2CEC0] rounded-lg px-4 py-3"><LogOut size={17}/> Sair da conta</button>

  </main>;
}



// Indicadores baseados exclusivamente nos check-ins disponíveis.
// Planos demonstrativos são separados para não indicar exercício efetivamente realizado.
function cmEvolutionStats(checkins, workouts, weeks=8){
const plans=new Map(workouts.map(p=>[p.id,p]));
const start=weekMonday();
const monday=new Date(`${start}T12:00:00`);
const periods=Array.from({length:weeks},(_,i)=>{
const d=new Date(monday);
d.setDate(d.getDate()-(weeks-1-i)*7);
return {key:localDate(d),label:d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'}),real:0,demo:0};
});
const map=new Map(periods.map(w=>[w.key,w]));
const valid=checkins.filter(c=>c.concluido===true);
let realTotal=0,demoTotal=0,unknownTotal=0;
for(const c of valid){
const plan=plans.get(c.plano_id);
// Sem plano correspondente: não classificar como treino real.
if(!plan){unknownTotal++;continue;}
const demo=plan.treino_json?.demonstrativo===true||plan.status!=='publicado';
if(demo)demoTotal++;else realTotal++;
const week=map.get(c.semana_inicio);
if(week)week[demo?'demo':'real']++;
}
const realWeeks=periods.filter(w=>w.real>0).length;
return {periods,realTotal,demoTotal,unknownTotal,realWeeks,
weekReal:periods.at(-1)?.real||0,
weekDemo:periods.at(-1)?.demo||0,
max:Math.max(1,...periods.map(w=>w.real+w.demo))};
}

function CmEvolutionChart({stats}){
return <div className="rounded-lg border border-[#30353A] bg-[#14171A] p-3">
<h4 className="font-medium text-sm">Frequência nas últimas 8 semanas</h4>
<div className="flex items-center gap-4 text-[11px] text-[#A3A8AD] mt-2">
<span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#D8B46B]"/>Treinos registrados</span>
<span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#4B545B]"/>Simulações de treino</span>
</div>
<div className="grid grid-cols-8 gap-1.5 items-end mt-5 h-28" aria-label="Gráfico de marcações semanais">
{stats.periods.map(w=><div key={w.key} className="h-full flex flex-col justify-end items-center gap-1 min-w-0" title={`Semana ${w.label}: ${w.real} reais, ${w.demo} simulações`}>
<span className="text-[10px] text-[#A3A8AD]">{w.real+w.demo}</span>
<div className="h-20 w-full flex flex-col justify-end rounded-t-sm overflow-hidden bg-[#153729]">
{w.demo>0&&<div className="w-full bg-[#4B545B]" style={{height:`${w.demo/stats.max*100}%`}}/>}
{w.real>0&&<div className="w-full bg-[#D8B46B]" style={{height:`${w.real/stats.max*100}%`}}/>}
</div>
<span className="text-[9px] text-[#A3A8AD] whitespace-nowrap">{w.label}</span>
</div>)}
</div>

  </div>;
}

// Ficha do aluno: leitura administrativa sem alterações em dados pessoais.
function AdminStudentDetails({profile,onboarding,workouts,diets,checkins,exerciseLookup,onClose}){
const [tab,setTab]=useState('questionario');
const fmt=d=>d?new Date(d).toLocaleDateString('pt-BR'):'Não informado';
const value=v=>Array.isArray(v)?(v.join(', ')||'Não informado'):(v===null||v===undefined||v===''?'Não informado':String(v));
const field=(label,v)=><div className="py-2 border-b border-[#30353A]/60 last:border-0" key={label}><p className="text-xs text-[#A3A8AD]">{label}</p><p className="text-sm mt-1 whitespace-pre-wrap break-words">{value(v)}</p></div>;
const opts=[['questionario','Questionário'],['treinos','Treinos'],['dieta','Dieta'],['evolucao','Evolução']];
const week=weekMonday();
const weekly=checkins.filter(x=>x.semana_inicio===week);
const completed=checkins.filter(x=>x.concluido);
const evolution=cmEvolutionStats(checkins,workouts);
const sortedWorkouts=[...workouts].sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at)));
const sortedDiets=[...diets].sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at)));
return <section className="rounded-lg border border-[#4B545B] bg-[#1B1E22] p-4 space-y-4">
<div className="flex items-start justify-between gap-2"><div className="min-w-0"><h3 className="font-semibold text-lg">Ficha do aluno</h3><p className="font-medium mt-2">{profile.nome||'Nome não informado'}</p><p className="text-xs text-[#A3A8AD] mt-1 break-all">{profile.email||'E-mail não informado'}</p></div><button onClick={onClose} aria-label="Fechar ficha" className="p-2 rounded-lg border border-[#434A50]"><X size={18}/></button></div>
<div className="grid grid-cols-2 gap-2">{opts.map(([id,label])=><button key={id} onClick={()=>setTab(id)} className={`text-xs rounded-lg border px-2 py-3 ${tab===id?'bg-[#D8B46B] border-[#D8B46B] text-[#14171A] font-semibold':'border-[#434A50] text-[#A3A8AD] bg-[#082B1E]'}`}>{label}</button>)}</div>
{tab==='questionario'&&<div className="rounded-lg bg-[#14171A] p-3">
{!onboarding?<p className="text-sm text-[#A3A8AD]">Questionário não encontrado.</p>:<>
{field('Objetivo',onboarding.objetivo)}
{field('Experiência em musculação',onboarding.experiencia_musculacao)}
{field('Idade',onboarding.idade)}
{field('Gênero',onboarding.genero)}
{field('Altura (cm)',onboarding.altura_cm)}
{field('Peso informado (kg)',onboarding.peso_atual)}
{field('Meta de peso (kg)',onboarding.meta_peso)}
{field('Nível de atividade',onboarding.nivel_atividade)}
{field('Local de treino',onboarding.estrutura)}
{field('Dias disponíveis',onboarding.disponibilidade)}
{field('Minutos por treino',onboarding.tempo_treino_min)}
{field('Equipamentos',onboarding.equipamentos)}
{field('Limitações informadas',onboarding.limitacoes_fisicas)}
{field('Restrições alimentares',onboarding.restricoes_alimentares)}
{field('Preferências alimentares',onboarding.preferencias_alimentares)}
{field('Hábitos alimentares',onboarding.habitos_alimentares)}
{field('Atualização do cadastro',onboarding.updated_at||onboarding.created_at)}
</>}
</div>}
{tab==='treinos'&&<div className="space-y-3">
<p className="text-xs text-[#A3A8AD]">{sortedWorkouts.length} plano(s) encontrado(s)</p>
{!sortedWorkouts.length&&<p className="text-sm">Não há treinos cadastrados.</p>}
{sortedWorkouts.map(plan=><article key={plan.id} className="rounded-lg border border-[#30353A] bg-[#14171A] p-3">
<h4 className="font-medium">{plan.treino_json?.titulo||'Plano de treino'}</h4><p className="text-xs text-[#D8B46B] mt-1">{plan.treino_json?.demonstrativo?'Treino demonstrativo — não liberado para execução':plan.status} · {fmt(plan.created_at)}</p>
{plan.treino_json?.justificativa&&<p className="text-xs text-[#A3A8AD] mt-2">{plan.treino_json.justificativa}</p>}
{(Array.isArray(plan.treino_json?.dias)?plan.treino_json.dias:[]).map((day,i)=><details key={i} className="mt-3 rounded-lg border border-[#30353A] p-2"><summary className="text-sm cursor-pointer text-[#D8B46B]">{day.dia||`Dia ${i+1}`} — {day.foco||'Treino'}</summary><div className="mt-2 space-y-2">{(day.exercicios||[]).map((ex,j)=><p key={j} className="text-xs text-[#A3A8AD] break-words">Exercício {j+1}: {exerciseLookup[ex.exercicio_id]?.nome||ex.nome||ex.exercicio_nome||'Exercício não encontrado na biblioteca'} · {ex.series??'—'} séries · {ex.repeticoes??'—'} repetições</p>)}</div></details>)}
</article>)}
<p className="text-xs text-[#A3A8AD]">Os nomes são consultados na biblioteca de exercícios do Supabase.</p>
</div>}
{tab==='dieta'&&<div className="space-y-3">
<p className="text-xs text-[#A3A8AD]">{sortedDiets.length} plano(s) alimentar(es) encontrado(s)</p>
{!sortedDiets.length&&<p className="text-sm">Não há planos alimentares cadastrados.</p>}
{sortedDiets.map(plan=><article key={plan.id} className="rounded-lg border border-[#30353A] bg-[#14171A] p-3">
<h4 className="font-medium">{plan.plano_json?.titulo||'Plano alimentar'}</h4><p className="text-xs text-[#D8B46B] mt-1">{plan.status||'Sem status'} · {fmt(plan.created_at)}</p>
<p className="text-xs text-[#A3A8AD] mt-2">{plan.plano_json?.introducao||'Plano de demonstração, sujeito a avaliação nutricional.'}</p>
{(Array.isArray(plan.plano_json?.refeicoes)?plan.plano_json.refeicoes:[]).map((r,i)=><div className="mt-3 border-t border-[#30353A] pt-2" key={i}><p className="text-sm font-medium text-[#D8B46B]">{r.nome||`Refeição ${i+1}`}</p><p className="text-xs text-[#A3A8AD] mt-1">{r.sugestao||'Sem detalhes'}</p></div>)}
{Array.isArray(plan.plano_json?.dicas)&&<p className="text-xs text-[#A3A8AD] mt-3">Dicas: {plan.plano_json.dicas.join(' · ')}</p>}
</article>)}
</div>}
{tab==='evolucao'&&<div className="space-y-3">
<div className="grid grid-cols-2 gap-2">
<div className="rounded-lg bg-[#14171A] p-3"><p className="text-xs text-[#A3A8AD]">Treinos registrados na semana</p><p className="text-2xl text-[#D8B46B] font-semibold mt-1">{evolution.weekReal}</p></div>
<div className="rounded-lg bg-[#14171A] p-3"><p className="text-xs text-[#A3A8AD]">Simulações nesta semana</p><p className="text-2xl text-[#A3A8AD] font-semibold mt-1">{evolution.weekDemo}</p></div>
<div className="rounded-lg bg-[#14171A] p-3"><p className="text-xs text-[#A3A8AD]">Histórico de treinos registrados</p><p className="text-2xl text-[#D8B46B] font-semibold mt-1">{evolution.realTotal}</p></div>
<div className="rounded-lg bg-[#14171A] p-3"><p className="text-xs text-[#A3A8AD]">Semanas com registros (8 últimas)</p><p className="text-2xl text-[#D8B46B] font-semibold mt-1">{evolution.realWeeks}/8</p></div>
</div>
<CmEvolutionChart stats={evolution}/>
<div className="rounded-lg bg-[#14171A] p-3 space-y-2">
<p className="text-sm font-medium">Histórico de marcações</p>
<p className="text-xs text-[#A3A8AD]">{evolution.demoTotal} marcações de treinos demonstrativos no período consultado</p>
{evolution.unknownTotal>0&&<p className="text-xs text-[#D8B46B]">{evolution.unknownTotal} marcação(ões) sem plano identificado, excluídas dos indicadores.</p>}
{!completed.length&&<p className="text-xs text-[#A3A8AD]">Nenhuma marcação cadastrada até o momento.</p>}
{[...completed].sort((x,y)=>String(y.semana_inicio).localeCompare(String(x.semana_inicio))).slice(0,12).map(c=>{
const plan=workouts.find(p=>p.id===c.plano_id);
const isDemo=!plan||plan.treino_json?.demonstrativo===true||plan.status!=='publicado';
return <div key={c.id} className="flex justify-between gap-2 border-t border-[#30353A] pt-2 text-xs"><span>Semana de {c.semana_inicio?.split('-').reverse().join('/')||'—'}</span><span className={isDemo?'text-[#A3A8AD]':'text-[#D8B46B]'}>{!plan?'Plano não encontrado':isDemo?'Simulação':'Registrado'}</span></div>;
})}
</div>
<p className="text-xs text-[#A3A8AD]">Indicadores de autorregistro: não comprovam a execução física. Propostas demonstrativas são apenas simulações. Histórico limitado aos dados consultados.</p>
</div>}

  </section>;
}

// Revisão no painel existente. Toda alteração passa por RPCs autenticadas no Supabase.
// demonstrativo: apenas visualização e edição; aprovação/publicação continuam bloqueadas no banco.
function AdminTrainingReview({treinos,profiles,onboarding,exerciseLookup,onUpdated}){
const [selectedId,setSelectedId]=useState(null);
const [editing,setEditing]=useState(false);
const [draft,setDraft]=useState(null);
const [library,setLibrary]=useState([]);
const [busy,setBusy]=useState(false);
const [error,setError]=useState('');
const [success,setSuccess]=useState('');
const [reason,setReason]=useState('');
const [showQuestionnaire,setShowQuestionnaire]=useState(false);
const [filter,setFilter]=useState('pendente');
const selected=treinos.find(x=>x.id===selectedId);
const isDemo=p=>p?.treino_json?.demonstrativo===true;
const isOfficialDraft=p=>p?.status==='rascunho'&&!isDemo(p);
const isApproved=p=>p?.revisao_status==='aprovado';
// A fila profissional não exibe simulações nem testes internos.
const officialPlans=treinos.filter(p=>
p?.treino_json?.demonstrativo!==true &&
p?.treino_json?.teste_interno!==true
);
const revisionFilters=[['pendente','Pendentes'],['aprovado','Aprovados'],['rejeitado','Rejeitados']];
const counts=Object.fromEntries(revisionFilters.map(([id])=>[
id, officialPlans.filter(p=>(p.revisao_status||'pendente')===id).length
]));
const items=officialPlans
.filter(p=>(p.revisao_status||'pendente')===filter)
.sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at)));
const student=id=>{const p=profiles.find(x=>x.id===id);return p?.nome||p?.email||'Aluno sem nome';};
const studentOnboarding=selected ? [...onboarding].filter(x=>x.user_id===selected.user_id)
.sort((a,b)=>String(b.updated_at||b.created_at||'').localeCompare(String(a.updated_at||a.created_at||'')))[0] : null;
const detailValue=v=>Array.isArray(v)?(v.length?v.join(', '):'Não informado'):
(v===null||v===undefined||String(v).trim()===''?'Não informado':String(v));
const questionField=(label,value)=> <div className="border-b border-[#30353A]/60 py-2 last:border-0" key={label}>
<p className="text-xs text-[#A3A8AD]">{label}</p>
<p className="text-sm mt-1 whitespace-pre-wrap break-words">{detailValue(value)}</p>

  </div>;
  const eligible=library.filter(x=>x.ativo&&x.metadata?.origem!=='metodologia_vinicius'&&x.metadata?.requer_avaliacao_profissional!==true);
  const uiField='w-full bg-[#14171A] border border-[#434A50] rounded-lg px-2 py-2 text-sm text-[#F2F3F4]';

async function openPlan(plan){
setSelectedId(plan.id);setEditing(false);setShowQuestionnaire(false);setError('');setSuccess('');setReason('');
setDraft(JSON.parse(JSON.stringify(plan.treino_json||{})));
}
async function startEdit(){
setError('');setSuccess('');
if(!library.length){
setBusy(true);
const {data,error:e}=await supabase.from('biblioteca_exercicios')
.select('id,nome,grupo_muscular,ativo,metadata').eq('ativo',true).limit(250);
setBusy(false);
if(e){setError('Erro ao carregar biblioteca: '+e.message);return;}
setLibrary(data||[]);
}
setEditing(true);
}
function updateDay(di,key,value){
setDraft(d=>({...d,dias:(d.dias||[]).map((day,i)=>i===di?{...day,[key]:value}:day)}));
}
function updateEx(di,ei,key,value){
setDraft(d=>({...d,dias:(d.dias||[]).map((day,i)=>i!==di?day:{...day,exercicios:(day.exercicios||[]).map((ex,j)=>j===ei?{...ex,[key]:value}:ex)})}));
}
function addExercise(di){
if(!eligible.length){setError('Não há exercícios elegíveis disponíveis.');return;}
setDraft(d=>({...d,dias:(d.dias||[]).map((day,i)=>i!==di?day:{...day,exercicios:[...(day.exercicios||[]),{exercicio_id:eligible[0].id,series:2,repeticoes:'8-12',observacao:''}]})}));
}
function removeExercise(di,ei){
setDraft(d=>({...d,dias:(d.dias||[]).map((day,i)=>i!==di?day:{...day,exercicios:(day.exercicios||[]).filter((_,j)=>j!==ei)})}));
}
async function invoke(functionName,args){
if(busy||!selected)return;
setBusy(true);setError('');setSuccess('');
try{
const {data,error:e}=await supabase.rpc(functionName,args);
if(e)throw e;
if(!data?.success)throw new Error('A operação não foi confirmada pelo servidor.');
setSuccess(functionName==='cm_editar_treino'?'Edição salva. Revisão redefinida para pendente.':functionName==='cm_revisar_treino'?'Revisão registrada.':'Treino publicado.');
setEditing(false);
await onUpdated();
}catch(e){setError(e.message||'Não foi possível concluir a operação.');}
finally{setBusy(false);}
}
function saveEdit(){
if(!draft?.titulo?.trim()){setError('Informe o título do treino.');return;}
if(!Array.isArray(draft.dias)||!draft.dias.length){setError('Inclua ao menos um dia.');return;}
if(draft.dias.some(day=>!day.dia?.trim()||!Array.isArray(day.exercicios)||!day.exercicios.length)){
setError('Cada dia precisa de nome e pelo menos um exercício.');return;
}
invoke('cm_editar_treino',{p_plano_id:selectedId,p_treino:draft});
}
return <div className="space-y-4">
<div className="rounded-lg bg-[#153B2A] border border-[#434A50] p-3 text-sm">
<h3 className="font-semibold text-[#D8B46B]">Revisão profissional de treinos</h3>
<p className="text-[#A3A8AD] mt-2 text-xs">Fila exclusiva de propostas oficiais. Simulações e testes internos ficam fora desta área. A publicação depende da aprovação profissional e da metodologia.</p>
</div>
<div className="flex flex-wrap gap-2">{revisionFilters.map(([id,label])=><button key={id} onClick={()=>{setFilter(id);setSelectedId(null);setEditing(false);setError('');setSuccess('');}} className={`rounded-lg px-3 py-2 text-xs border ${filter===id?'bg-[#D8B46B] text-[#14171A] border-[#D8B46B]':'border-[#434A50]'}`}>{label} ({counts[id]})</button>)}</div>
<p className="text-xs text-[#A3A8AD]">{items.length} treino(s) encontrado(s)</p>
{!items.length&&<p className="text-sm text-[#A3A8AD]">Nenhum treino oficial nesta situação. Os testes anteriores continuam preservados no banco.</p>}
{items.map(p=><button key={p.id} onClick={()=>openPlan(p)} className={`w-full text-left rounded-lg border p-3 ${selectedId===p.id?'border-[#D8B46B] bg-[#2B281F]':'border-[#30353A] bg-[#1B1E22]'}`}>
<div className="flex justify-between gap-2 items-start"><div className="min-w-0"><p className="font-semibold text-sm">{p.treino_json?.titulo||'Treino sem título'}</p><p className="text-xs text-[#A3A8AD] mt-1">{student(p.user_id)}</p></div><Eye size={18} className="text-[#D8B46B] shrink-0"/></div>
<p className="text-xs text-[#D8B46B] mt-2">{p.status} · revisão: {p.revisao_status||'pendente'}</p>
</button>)}
{selected&&draft&&<section className="rounded-lg border border-[#4B545B] bg-[#1B1E22] p-4 space-y-4">
<div className="flex justify-between items-start gap-3"><div><h3 className="font-semibold text-lg">{draft.titulo||'Treino'}</h3><p className="text-xs text-[#A3A8AD] mt-1">Aluno: {student(selected.user_id)}</p></div><button className="text-[#D8B46B]" onClick={()=>{setSelectedId(null);setEditing(false);}} aria-label="Fechar treino"><X size={18}/></button></div>
<p className="text-xs text-[#D8B46B]">{isDemo(selected)?'Plano demonstrativo — não é prescrição':'Plano não demonstrativo'} · {selected.status}</p>
<div className="rounded-lg border border-[#434A50] bg-[#14171A] p-3">
<button type="button" onClick={()=>setShowQuestionnaire(v=>!v)}
aria-expanded={showQuestionnaire}
className="w-full text-left flex items-center justify-between gap-2 text-sm font-semibold text-[#D8B46B]">
<span>Questionário do aluno</span><span className="text-xs">{showQuestionnaire?'Ocultar':'Visualizar'}</span>
</button>
{showQuestionnaire&&(!studentOnboarding?
<p className="text-sm text-[#A3A8AD] mt-3">Questionário não encontrado ou acesso não autorizado.</p>:
<div className="mt-3">
<p className="text-xs text-[#A3A8AD] mb-2">Dados informados pelo aluno. Conferir informações e limitações antes de avaliar a proposta.</p>
{questionField('Objetivo',studentOnboarding.objetivo)}
{questionField('Experiência em musculação',studentOnboarding.experiencia_musculacao)}
{questionField('Tempo de experiência (meses)',studentOnboarding.tempo_experiencia_meses)}
{questionField('Idade',studentOnboarding.idade)}
{questionField('Gênero',studentOnboarding.genero)}
{questionField('Altura (cm)',studentOnboarding.altura_cm)}
{questionField('Peso atual (kg)',studentOnboarding.peso_atual)}
{questionField('Meta de peso (kg)',studentOnboarding.meta_peso)}
{questionField('Nível de atividade',studentOnboarding.nivel_atividade)}
{questionField('Local do treino',studentOnboarding.estrutura)}
{questionField('Dias disponíveis',studentOnboarding.disponibilidade)}
{questionField('Minutos por treino',studentOnboarding.tempo_treino_min)}
{questionField('Equipamentos disponíveis',studentOnboarding.equipamentos)}
{questionField('Dores, lesões e limitações relatadas',studentOnboarding.limitacoes_fisicas)}
{questionField('Restrições alimentares informadas',studentOnboarding.restricoes_alimentares)}
{questionField('Preferências alimentares',studentOnboarding.preferencias_alimentares)}
{questionField('Hábitos alimentares',studentOnboarding.habitos_alimentares)}
{questionField('Atualizado em',studentOnboarding.updated_at?new Date(studentOnboarding.updated_at).toLocaleString('pt-BR'):'Não informado')}
</div>
)}
</div>
{editing&&<label className="block text-sm">Título<input className={uiField+' mt-1'} value={draft.titulo||''} maxLength={160} onChange={e=>setDraft(d=>({...d,titulo:e.target.value}))}/></label>}
{Array.isArray(draft.dias)&&draft.dias.map((day,di)=><div key={di} className="rounded-lg bg-[#14171A] border border-[#434A50] p-3 space-y-3">
{editing?<div className="grid grid-cols-2 gap-2"><label className="text-xs">Dia<input className={uiField+' mt-1'} value={day.dia||''} onChange={e=>updateDay(di,'dia',e.target.value)}/></label><label className="text-xs">Foco<input className={uiField+' mt-1'} value={day.foco||''} onChange={e=>updateDay(di,'foco',e.target.value)}/></label></div>:<div><p className="font-semibold text-[#D8B46B]">{day.dia}</p><p className="text-xs text-[#A3A8AD]">{day.foco}</p></div>}
{(day.exercicios||[]).map((ex,ei)=><div key={ei} className="rounded-lg border border-[#30353A] p-3 space-y-2">
{editing?<>
<label className="text-xs block">Exercício<select className={uiField+' mt-1'} value={ex.exercicio_id||''} onChange={e=>updateEx(di,ei,'exercicio_id',e.target.value)}>{!eligible.some(x=>x.id===ex.exercicio_id)&&<option value={ex.exercicio_id}>{exerciseLookup[ex.exercicio_id]?.nome||'Exercício atual (não elegível)'}</option>}{eligible.map(x=><option key={x.id} value={x.id}>{x.nome}</option>)}</select></label>
<div className="grid grid-cols-2 gap-2"><label className="text-xs">Séries<select className={uiField+' mt-1'} value={ex.series||2} onChange={e=>updateEx(di,ei,'series',Number(e.target.value))}>{[1,2,3,4].map(x=><option key={x} value={x}>{x}</option>)}</select></label><label className="text-xs">Repetições<input className={uiField+' mt-1'} maxLength={40} value={ex.repeticoes||''} onChange={e=>updateEx(di,ei,'repeticoes',e.target.value)}/></label></div>
<label className="text-xs block">Observação<input className={uiField+' mt-1'} maxLength={300} value={ex.observacao||''} onChange={e=>updateEx(di,ei,'observacao',e.target.value)}/></label>
<button onClick={()=>removeExercise(di,ei)} className="text-xs text-red-200 underline">Remover exercício</button>
</>:<><p className="text-sm font-medium">{exerciseLookup[ex.exercicio_id]?.nome||ex.exercicio_id}</p><p className="text-xs text-[#D8B46B]">{ex.series} séries · {ex.repeticoes} repetições</p>{ex.observacao&&<p className="text-xs text-[#A3A8AD]">{ex.observacao}</p>}</>}
</div>)}
{editing&&day.exercicios?.length<8&&<button onClick={()=>addExercise(di)} disabled={!eligible.length} className="text-sm text-[#D8B46B] flex gap-1 items-center disabled:opacity-40"><Plus size={15}/> Adicionar exercício</button>}
</div>)}
{error&&<p role="alert" className="rounded-lg p-3 bg-red-950/40 text-red-200 text-xs">{error}</p>}
{success&&<p role="status" className="rounded-lg p-3 bg-[#2B281F] text-[#D8B46B] text-xs">{success}</p>}
{editing?<div className="flex gap-2"><button onClick={()=>{setEditing(false);setDraft(JSON.parse(JSON.stringify(selected.treino_json)));setError('');}} className="flex-1 border border-[#434A50] rounded-lg py-3 text-sm">Cancelar</button><button onClick={saveEdit} disabled={busy} className="flex-1 bg-[#D8B46B] text-[#14171A] font-semibold rounded-lg py-3 text-sm disabled:opacity-40">{busy?'Salvando...':'Salvar edição'}</button></div>:<>
{selected.status==='rascunho'&&<button onClick={startEdit} disabled={busy} className="w-full border border-[#D8B46B] text-[#D8B46B] rounded-lg py-3 text-sm disabled:opacity-40">Editar treino</button>}
{isDemo(selected)?<p className="text-xs text-[#F1D8A2]">Aprovação e publicação bloqueadas: treino demonstrativo. Edição não o transforma em plano oficial.</p>:isOfficialDraft(selected)?<>
<p className="text-xs text-[#A3A8AD]">Revisão profissional. A publicação exige também metodologia aprovada e validações do servidor.</p>
<label className="block text-xs">Motivo da rejeição<textarea className={uiField+' mt-2'} rows={2} value={reason} onChange={e=>setReason(e.target.value)} placeholder="Obrigatório ao rejeitar"/></label>
<div className="grid grid-cols-2 gap-2"><button onClick={()=>invoke('cm_revisar_treino',{p_plano_id:selected.id,p_decisao:'aprovar',p_motivo:null})} disabled={busy||isApproved(selected)} className="bg-[#D8B46B] text-[#14171A] rounded-lg p-3 font-semibold text-sm disabled:opacity-40">Aprovar</button><button onClick={()=>invoke('cm_revisar_treino',{p_plano_id:selected.id,p_decisao:'rejeitar',p_motivo:reason})} disabled={busy||!reason.trim()} className="border border-red-400/60 text-red-200 rounded-lg p-3 text-sm disabled:opacity-40">Rejeitar</button></div>
<button onClick={()=>invoke('cm_publicar_treino',{p_plano_id:selected.id})} disabled={busy||!isApproved(selected)||selected.metodologia_aprovada!==true} className="w-full border border-[#434A50] rounded-lg p-3 text-sm disabled:opacity-40">Publicar treino</button>
{selected.metodologia_aprovada!==true&&<p className="text-xs text-[#F1D8A2]">Publicação indisponível até a aprovação formal da metodologia.</p>}
</>:null}
</>}
</section>}

  </div>;
}

function AdminScreen({userId,onSignOut}){
 const [section,setSection]=useState('alunos'),[data,setData]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const alive=useRef(false),running=useRef(false);
 async function refresh(){
  if(running.current)return;running.current=true;setBusy(true);setError('');
  try{const {data:d,error:e}=await supabase.rpc('cm_admin_resumo_atual');if(e)throw e;if(!d||typeof d.alunos_ativos!=='number'||!d.filas)throw new Error('Resposta inválida');if(alive.current)setData(d);}
  catch(e){if(alive.current)setError(e.message||'Não foi possível carregar os indicadores.');}
  finally{running.current=false;if(alive.current)setBusy(false);}
 }
 useEffect(()=>{alive.current=true;refresh();return()=>{alive.current=false;};},[userId]);
 useEffect(()=>{if(section==='resumo')refresh();},[section]);
 const metrics=[['alunos_ativos','Alunos ativos',Users],['anamneses','Anamneses preenchidas',Check],['alunos_avaliados','Alunos avaliados',Activity],['solicitacoes_abertas','Solicitações novas',MessageCircle],['treinos_publicados','Treinos publicados',Dumbbell],['dietas_publicadas','Dietas publicadas',Utensils],['rascunhos','Planejamentos em elaboração',ShieldCheck],['registros_hoje','Itens registrados hoje',TrendingUp]];
 const queueLabels={pendente:'Pendente',processando:'Processando',referencias_prontas:'Referências prontas',respondida:'Respondida',encaminhada:'Encaminhada',falhou:'Falhou'};
 return <main className="flex-1 min-h-0 flex flex-col">
 <div className="px-5 pt-5 pb-3 border-b border-[#30353A] shrink-0"><div className="flex items-center justify-between gap-3"><div><p className="flex items-center gap-2 text-xs text-[#D8B46B]"><ShieldCheck size={15}/> Área restrita</p><h2 className="text-xl font-semibold mt-1">Painel Administrativo</h2></div><button type="button" aria-label="Sair da conta" onClick={onSignOut} className="border border-[#434A50] rounded-lg p-2"><LogOut size={19}/></button></div><div className="mt-4 flex gap-2">{[['alunos','Alunos e planejamentos'],['resumo','Resumo']].map(([id,label])=><button type="button" key={id} aria-current={section===id?'page':undefined} onClick={()=>setSection(id)} className={`px-3 py-2 rounded-lg text-sm border ${section===id?'bg-[#D8B46B] text-[#14171A] border-[#D8B46B]':'bg-[#1B1E22] border-[#434A50] text-[#A3A8AD]'}`}>{label}</button>)}</div></div>
 <div className="flex-1 min-h-0 overflow-y-auto px-5 py-5 space-y-4">
 <div hidden={section!=='alunos'}><CMEquipeAtendimento/></div>{section==='resumo'&&<><div className="flex items-center justify-between"><h3 className="font-semibold">Visão geral</h3><button type="button" onClick={refresh} disabled={busy} className={cmPreviewBtn}><RefreshCw size={16} className={busy?'animate-spin':''}/> Atualizar</button></div>{error&&<p role="alert" className="text-sm text-red-200">{error}</p>}{!data&&busy&&<p className="text-sm">Carregando indicadores…</p>}{data&&<><div className="grid grid-cols-2 gap-3">{metrics.map(([key,label,Icon])=><div key={key} className={cmAreaCard}><Icon size={18} className="text-[#D8B46B]"/><p className="text-2xl font-semibold mt-2">{data[key]}</p><p className="text-xs text-[#A3A8AD]">{label}</p></div>)}</div><section className={cmAreaCard}><h3 className="font-semibold">Processamento das automações</h3><p className="text-xs text-[#A3A8AD]">Contagens acumuladas por situação. Não indicam disponibilidade do servidor em tempo real.</p>{[['treino','Treinamento'],['dieta','Alimentação'],['chat','Chat']].map(([key,label])=><div key={key} className="border-t border-[#434A50] pt-3"><h4 className="font-medium">{label}</h4><div className="flex flex-wrap gap-2 mt-2">{Object.entries(data.filas[key]||{}).length?Object.entries(data.filas[key]).map(([status,n])=><span key={status} className="rounded-md border border-[#434A50] px-2 py-1 text-xs">{queueLabels[status]||status}: {n}</span>):<span className="text-xs text-[#A3A8AD]">Nenhuma tarefa registrada</span>}</div></div>)}</section></>}</>}
 </div></main>;
}

function SubscriptionScreen({userId}){
const [plans,setPlans]=useState([]);const [subscription,setSubscription]=useState(null);
const [loading,setLoading]=useState(true);const [busy,setBusy]=useState(false);const [error,setError]=useState('');const [notice,setNotice]=useState('');
async function refresh(){
setLoading(true);setError('');
const [{data:catalog,error:catalogError},{data:current,error:currentError}]=await Promise.all([
supabase.from('cm_planos_assinatura').select('codigo,nome,descricao,valor_mensal_centavos,ativo').eq('ativo',true).not('valor_mensal_centavos','is',null).order('ordem'),
supabase.from('cm_assinaturas').select('plano_codigo,status,created_at').eq('user_id',userId).maybeSingle()
]);
if(catalogError||currentError)setError((catalogError||currentError).message||'Falha ao carregar os planos.');
else{setPlans(catalog||[]);setSubscription(current||null);}
setLoading(false);
}
useEffect(()=>{if(userId)refresh();},[userId]);
async function choose(code){
setBusy(true);setError('');setNotice('');
const {data,error}=await supabase.rpc('cm_escolher_plano',{p_plano_codigo:code});
if(error)setError(error.message||'Não foi possível registrar sua escolha.');
else{setNotice('Plano selecionado. A cobrança será habilitada quando o pagamento estiver integrado.');await refresh();}
setBusy(false);
}
const money=c=>c==null?'Valor a definir':(Number(c)/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})+'/mês';
return <main className="flex-1 overflow-y-auto px-5 py-6 space-y-4"><div><h2 className="text-2xl font-semibold">Planos mensais</h2><p className="text-sm text-[#A3A8AD] mt-1">Escolha o acompanhamento que combina com você.</p></div>
{subscription&&<div className="rounded-lg border border-[#4B545B] bg-[#212529] p-4 text-sm">Plano atual: <strong>{plans.find(p=>p.codigo===subscription.plano_codigo)?.nome||subscription.plano_codigo}</strong> · {subscription.status==='ativa'?'Ativo':'Aguardando cobrança'}</div>}
{loading&&<p className="text-sm text-[#A3A8AD]">Carregando opções...</p>}{error&&<p role="alert" className="text-sm text-red-200">{error}</p>}{notice&&<p role="status" className="text-sm text-emerald-200">{notice}</p>}
{!loading&&plans.map(p=><article key={p.codigo} className="rounded-lg border border-[#30353A] bg-[#1B1E22] p-4"><div className="flex justify-between gap-3"><div><h3 className="font-semibold text-lg">{p.nome}</h3><p className="text-sm text-[#A3A8AD] mt-1">{p.descricao}</p></div><p className="shrink-0 text-[#D8B46B] font-semibold">{money(p.valor_mensal_centavos)}</p></div><button disabled={busy||subscription?.plano_codigo===p.codigo} onClick={()=>choose(p.codigo)} className="w-full mt-4 rounded-lg bg-[#D8B46B] text-[#14171A] font-semibold p-3 disabled:opacity-50">{subscription?.plano_codigo===p.codigo?'Plano selecionado':busy?'Salvando...':'Escolher plano'}</button></article>)}
{!loading&&!plans.length&&<p className="text-sm text-[#A3A8AD]">Os planos ainda não foram publicados pelo administrador.</p>}
<p className="text-xs text-[#858B91]">A escolha fica registrada, mas esta versão não realiza cobrança. A integração com ASAAS será conectada depois.</p>

  </main>;
}

// Daily diet self-report used for the separate nutrition ranking.
function DietCheckin({userId}){
const [done,setDone]=useState(false);const [busy,setBusy]=useState(false);const [error,setError]=useState('');
const day=localDate();
async function refresh(){const {data,error}=await supabase.from('cm_dieta_checkins').select('id').eq('user_id',userId).eq('dia',day).maybeSingle();if(error)setError(error.message);else setDone(!!data);}
useEffect(()=>{if(userId)refresh();},[userId,day]);
async function toggle(){setBusy(true);setError('');const {data}=await supabase.from('cm_dieta_checkins').select('id').eq('user_id',userId).eq('dia',day).maybeSingle();let result;if(data)result=await supabase.from('cm_dieta_checkins').delete().eq('id',data.id);else result=await supabase.from('cm_dieta_checkins').insert({user_id:userId,dia:day,concluido:true});if(result.error)setError(result.error.message);else setDone(!data);setBusy(false);}
return <section className="rounded-lg bg-[#1B1E22] border border-[#30353A] p-4"><h3 className="font-semibold">Acompanhamento da dieta</h3><p className="text-xs text-[#A3A8AD] mt-1">Marque quando conseguiu seguir sua organização alimentar hoje.</p><button onClick={toggle} disabled={busy} className={`w-full mt-3 rounded-lg border p-3 text-sm ${done?'border-[#4B545B] bg-[#292E33]':'border-[#30353A] bg-[#14171A]'} disabled:opacity-50`}>{busy?'Salvando...':done?'✓ Registro de hoje concluído':'Marcar meu dia como concluído'}</button>{error&&<p role="alert" className="text-xs text-red-200 mt-2">{error}</p>}</section>;
}

// Rankings are based on self-reported completed check-ins, with simulated workouts excluded.
function AdminRankings(){
const [rows,setRows]=useState({});const [mode,setMode]=useState('treino');const [loading,setLoading]=useState(true);const [error,setError]=useState('');
useEffect(()=>{let active=true;(async()=>{setLoading(true);const [{data:profiles,error:e1},{data:workouts,error:e2},{data:diets,error:e3},{data:plans,error:e4}]=await Promise.all([
supabase.from('profiles').select('id,nome,email,role,is_admin').limit(1000),
supabase.from('cm_treino_checkins').select('id,user_id,plano_id,semana_inicio,concluido').eq('concluido',true).limit(5000),
supabase.from('cm_dieta_checkins').select('id,user_id,dia,concluido').eq('concluido',true).limit(5000),
supabase.from('planos_treino').select('id,user_id,status,treino_json').limit(1000)
]);if(!active)return;const err=e1||e2||e3||e4;if(err)setError(err.message);else setRows({profiles:profiles||[],workouts:workouts||[],diets:diets||[],plans:plans||[]});setLoading(false);})();return()=>{active=false;};},[]);
const start=weekMonday();const month=localDate().slice(0,7);const students=(rows.profiles||[]).filter(p=>!(p.is_admin||p.role==='admin'||p.role==='professor'));
const results=students.map(p=>{const count=mode==='treino'?(rows.workouts||[]).filter(c=>c.user_id===p.id&&c.semana_inicio===start&&(rows.plans||[]).some(t=>t.id===c.plano_id&&t.user_id===p.id&&t.status==='publicado'&&t.treino_json?.demonstrativo!==true)).length:(rows.diets||[]).filter(c=>c.user_id===p.id&&String(c.dia).startsWith(month)).length;return {...p,count};}).sort((a,b)=>b.count-a.count||String(a.nome||a.email).localeCompare(String(b.nome||b.email),'pt-BR'));
return <section className="space-y-4"><div><h3 className="text-lg font-semibold">Ranking dos alunos</h3><p className="text-xs text-[#A3A8AD] mt-1">Treino: semana atual · Dieta: registros deste mês. Os dados são autorrelatados.</p></div><div className="grid grid-cols-2 gap-2"><button onClick={()=>setMode('treino')} className={`rounded-lg border p-3 text-sm ${mode==='treino'?'bg-[#D8B46B] text-[#14171A]':'border-[#434A50]'}`}>Ranking de treino</button><button onClick={()=>setMode('dieta')} className={`rounded-lg border p-3 text-sm ${mode==='dieta'?'bg-[#D8B46B] text-[#14171A]':'border-[#434A50]'}`}>Ranking de dieta</button></div>{loading&&<p className="text-sm">Carregando ranking...</p>}{error&&<p role="alert" className="text-sm text-red-200">{error}</p>}{!loading&&!error&&results.map((p,i)=><div key={p.id} className="flex items-center justify-between rounded-lg border border-[#30353A] bg-[#1B1E22] p-3"><div className="flex items-center gap-3"><span className="grid place-items-center w-9 h-9 rounded-full bg-[#14171A] text-[#D8B46B] font-semibold">{i+1}º</span><div><p className="font-medium text-sm">{p.nome||'Aluno sem nome'}</p><p className="text-xs text-[#A3A8AD]">{p.email}</p></div></div><strong className="text-[#D8B46B]">{p.count} {mode==='treino'?'treino(s)':'dia(s)'}</strong></div>)}{!loading&&!results.length&&<p className="text-sm text-[#A3A8AD]">Ainda não há alunos no ranking.</p>}</section>;
}


function HomeDashboard({profile,subscription,training,diet,onNavigate}){
  const [ranking,setRanking]=useState([]);
  const [news,setNews]=useState([]);
  const [loadingRanking,setLoadingRanking]=useState(true);
  const [loadingNews,setLoadingNews]=useState(true);
  const [rankingError,setRankingError]=useState('');
  const [newsError,setNewsError]=useState('');
  const planIsActive=subscription?.status==='ativa';
  const planCode=planIsActive?subscription.plano_codigo:'completo';
  const showTraining=planCode==='treino'||planCode==='completo';
  const showDiet=planCode==='dieta'||planCode==='completo';
  const [summary,setSummary]=useState(planCode==='dieta'?'dieta':'treino');
  const [rankingMode,setRankingMode]=useState('treino');
  useEffect(()=>{setSummary(planCode==='dieta'?'dieta':'treino');},[planCode]);
  useEffect(()=>{
    let alive=true;
    (async()=>{
      const {data,error}=await supabase.rpc('cm_rankings_home');
      if(!alive)return;
      if(error)setRankingError(error.message||'Não foi possível carregar os rankings.');
      else setRanking(data||[]);
      setLoadingRanking(false);
    })();
    return()=>{alive=false;};
  },[]);
  useEffect(()=>{
    let alive=true;
    (async()=>{
      const {data,error}=await supabase.functions.invoke('cm-noticias-fit');
      if(!alive)return;
      if(error)setNewsError('As notícias não estão disponíveis agora.');
      else setNews(Array.isArray(data?.items)?data.items:[]);
      setLoadingNews(false);
    })();
    return()=>{alive=false;};
  },[]);
  const workoutRank=ranking.filter(x=>x.modalidade==='treino');
  const dietRank=ranking.filter(x=>x.modalidade==='dieta');
  const selectedRank=rankingMode==='treino'?workoutRank:dietRank;
  const userRank=selectedRank.find(x=>x.usuario_atual);
  const days=Array.isArray(training?.treino_json?.dias)?training.treino_json.dias:[];
  const meals=Array.isArray(diet?.plano_json?.refeicoes)?diet.plano_json.refeicoes:[];
  const card='rounded-lg border border-[#30353A] bg-[#1B1E22] p-4';
  const fmtNewsDate=value=>value?new Date(value).toLocaleDateString('pt-BR',{day:'2-digit',month:'short'}):'';
  return <main className="flex-1 min-h-0 overflow-y-auto px-5 py-6 space-y-5">
    <section className="border-b border-[#30353A] pb-4">
      <p className="text-[10px] font-bold text-[#D8B46B]">Painel do aluno</p>
      <h2 className="text-3xl font-black tracking-tight mt-1">Olá, {profile?.nome?.split(' ')[0]||'aluno'}.</h2>
      <p className="text-sm text-[#A3A8AD] mt-1">Treino, nutrição e resultados.</p>
    </section>
    <section className="space-y-2" aria-label="Acesso rápido">
      {[{id:'treino',label:'Treino',detail:'Abrir plano de treino',Icon:Dumbbell,available:showTraining},{id:'dieta',label:'Nutrição',detail:'Abrir plano alimentar',Icon:Utensils,available:showDiet}].map(({id,label,detail,Icon,available})=><button key={id} onClick={()=>onNavigate(available?id:'planos')} className="flex w-full items-center gap-3 border border-[#30353A] bg-[#1B1E22] px-3.5 py-3 text-left transition-colors hover:bg-[#212529] active:bg-[#292E33]"><span className="text-[#D8B46B]"><Icon size={20}/></span><span className="min-w-0 flex-1"><strong className="block text-xs font-extrabold ">{label}</strong><span className="mt-0.5 block text-xs text-[#A3A8AD]">{available?detail:'Ver opções de plano'}</span></span><ChevronRight size={17} className="text-[#858B91]"/></button>)}
    </section>
    <section className={card}>
      <div className="flex items-start justify-between gap-3"><div><h3 className="font-bold text-lg">Resumo do plano</h3><p className="text-xs text-[#A3A8AD] mt-1">{planIsActive?`Plano ativo: ${subscription.plano_codigo==='completo'?'Treino + Dieta':subscription.plano_codigo==='treino'?'Treino':'Dieta'}`:'Escolha treino ou nutrição.'}</p></div><Activity size={19} className="text-[#D8B46B]"/></div>
      {showTraining&&showDiet&&<div className="grid grid-cols-2 gap-2 mt-4"><button onClick={()=>setSummary('treino')} className={`rounded-lg border p-2 text-sm ${summary==='treino'?'bg-[#D8B46B] text-[#14171A] border-[#D8B46B]':'border-[#434A50] text-[#A3A8AD]'}`}>Meu treino</button><button onClick={()=>setSummary('dieta')} className={`rounded-lg border p-2 text-sm ${summary==='dieta'?'bg-[#D8B46B] text-[#14171A] border-[#D8B46B]':'border-[#434A50] text-[#A3A8AD]'}`}>Minha dieta</button></div>}
      {summary==='treino'&&showTraining&&<div className="mt-4"><h4 className="font-semibold">{training?.treino_json?.titulo||'Seu treino'}</h4>{training?.treino_json?.demonstrativo&&<p className="text-[11px] text-[#D8B46B] mt-1">Plano demonstrativo</p>}<p className="text-sm text-[#A3A8AD] mt-2">{training?.treino_json?.justificativa||'Confira os dias e focos do seu plano.'}</p>{days.length?<div className="mt-3 space-y-2">{days.slice(0,3).map((d,i)=><p key={i} className="text-xs rounded-lg bg-[#14171A] p-2"><strong className="text-[#D8B46B]">{d.dia||`Dia ${i+1}`}</strong>{d.foco?` · ${d.foco}`:''} · {(d.exercicios||[]).length} exercício(s)</p>)}</div>:<p className="text-xs text-[#A3A8AD] mt-2">Ainda não há treino disponível.</p>}<button onClick={()=>onNavigate('treino')} className="mt-3 text-sm text-[#D8B46B] underline">Abrir treino</button></div>}
      {summary==='dieta'&&showDiet&&<div className="mt-4"><h4 className="font-semibold">{diet?.plano_json?.titulo||'Sua organização alimentar'}</h4><p className="text-sm text-[#A3A8AD] mt-2">{diet?.plano_json?.introducao||'Confira suas sugestões de refeições e hábitos.'}</p>{meals.length?<div className="mt-3 space-y-2">{meals.slice(0,3).map((m,i)=><p key={i} className="text-xs rounded-lg bg-[#14171A] p-2"><strong className="text-[#D8B46B]">{m.nome||`Refeição ${i+1}`}</strong>{m.sugestao?` · ${m.sugestao}`:''}</p>)}</div>:<p className="text-xs text-[#A3A8AD] mt-2">Ainda não há sugestões alimentares disponíveis.</p>}<button onClick={()=>onNavigate('dieta')} className="mt-3 text-sm text-[#D8B46B] underline">Abrir dieta</button></div>}
    </section>
    <section className={card}>
      <div className="flex items-center justify-between gap-2"><div><h3 className="font-bold text-lg">Ranking</h3><p className="text-xs text-[#A3A8AD] mt-1">Posição dos alunos por atividade registrada.</p></div><Trophy size={20} className="text-[#D8B46B]"/></div>
      <div className="grid grid-cols-2 gap-2 mt-4"><button onClick={()=>setRankingMode('treino')} className={`rounded-lg border p-2 text-xs ${rankingMode==='treino'?'bg-[#D8B46B] text-[#14171A] border-[#D8B46B]':'border-[#434A50] text-[#A3A8AD]'}`}>Ranking de treino</button><button onClick={()=>setRankingMode('dieta')} className={`rounded-lg border p-2 text-xs ${rankingMode==='dieta'?'bg-[#D8B46B] text-[#14171A] border-[#D8B46B]':'border-[#434A50] text-[#A3A8AD]'}`}>Ranking de dieta</button></div>
      {loadingRanking&&<p className="text-sm text-[#A3A8AD] mt-3">Carregando rankings...</p>}{rankingError&&<p role="alert" className="text-xs text-red-200 mt-3">{rankingError}</p>}
      {!loadingRanking&&!rankingError&&<><p className="text-[11px] text-[#A3A8AD] mt-3">{rankingMode==='treino'?'Treinos concluídos nesta semana':'Dias registrados neste mês'}</p>{selectedRank.slice(0,3).map((row,i)=><div key={`${summary}-${row.nome}-${i}`} className={`mt-2 flex items-center justify-between rounded-lg p-2 ${row.usuario_atual?'bg-[#2B281F] border border-[#4B545B]':'bg-[#14171A]'}`}><span className="text-xs"><strong className="text-[#D8B46B]">{row.posicao}º</strong> · {row.usuario_atual?'Você':row.nome}</span><strong className="text-xs">{row.total} {rankingMode==='treino'?'treino(s)':'dia(s)'}</strong></div>)}{userRank&&userRank.posicao>3&&<p className="text-xs text-[#D8B46B] mt-2">Sua posição: {userRank.posicao}º de {selectedRank.length} alunos</p>}{!selectedRank.length&&<p className="text-xs text-[#A3A8AD] mt-3">Ainda não há registros para este ranking.</p>}</>}
      <p className="text-[10px] text-[#858B91] mt-3">Rankings baseados em autorregistros: treino publicado na semana atual e marcações de dieta no mês.</p>
    </section>
    <section className={card}>
      <div className="flex items-center justify-between gap-2"><div><h3 className="font-semibold text-lg">Notícias do mundo fit</h3><p className="text-xs text-[#A3A8AD] mt-1">Atualizadas ao abrir o app.</p></div><Activity size={20} className="text-[#D8B46B]"/></div>
      {loadingNews&&<p className="text-sm text-[#A3A8AD] mt-3">Buscando notícias...</p>}{newsError&&<p role="alert" className="text-xs text-[#D8B46B] mt-3">{newsError}</p>}
      {!loadingNews&&!newsError&&!news.length&&<p className="text-sm text-[#A3A8AD] mt-3">Nenhuma notícia disponível no momento.</p>}
      <div className="mt-3 space-y-3">{news.slice(0,5).map((item,i)=><a key={item.link||i} href={item.link} target="_blank" rel="noopener noreferrer" className="block rounded-lg bg-[#14171A] border border-[#30353A] p-3 hover:border-[#4B545B]"><p className="text-sm font-medium leading-snug">{item.title}</p><p className="text-[10px] text-[#A3A8AD] mt-2">{[item.source,fmtNewsDate(item.published_at)].filter(Boolean).join(' · ')}</p></a>)}</div>
      <p className="text-[10px] text-[#858B91] mt-3">As matérias são de fontes externas. Consulte a publicação original e profissionais qualificados antes de mudar treino ou alimentação.</p>
    </section>
  </main>;
}


const cmPreviewBox='rounded-lg border border-[#434A50] bg-[#14171A] px-3 py-2 w-full text-sm';
const cmPreviewBtn='rounded-lg border border-[#434A50] px-3 py-2 text-sm text-[#D8B46B] disabled:opacity-40';
const cmPreviewLabel=v=>String(v??'').replace(/_/g,' ').replace(/^./,s=>s.toUpperCase());
const cmPreviewVisible=(f,a)=>!f.visivel_se || a[f.visivel_se.campo]===f.visivel_se.igual;

function CampoPreview({field:f,value,onChange,id}){
 const name=`${id}-${f.codigo}`;
 const title=<label htmlFor={name} className="block text-sm font-medium text-[#F2F3F4]">{f.codigo==='autorizacao_dados_saude'?'Confirmo que não estou informando dados reais de saúde':f.rotulo}{f.unidade?` (${f.unidade})`:''}{f.obrigatorio?' *':''}</label>;
 if(f.tipo==='lista_objetos'){
  const list=Array.isArray(value)?value:[];
  return <div className="space-y-2"><p className="text-sm font-medium">{f.rotulo}</p>{list.map((item,i)=><div key={i} className="rounded-lg border border-[#30353A] p-3 space-y-2">{(f.campos||[]).map(sub=><CampoPreview key={sub.codigo} field={sub} id={`${name}-${i}`} value={item[sub.codigo]} onChange={v=>onChange(list.map((r,j)=>j===i?{...r,[sub.codigo]:v}:r))}/>)}<button type="button" className={cmPreviewBtn} onClick={()=>onChange(list.filter((_,j)=>j!==i))}>Remover</button></div>)}<button type="button" className={cmPreviewBtn} disabled={list.length>=5} onClick={()=>onChange([...list,{}])}>+ Adicionar item</button></div>;
 }
 if(f.tipo==='multipla'){
  const list=Array.isArray(value)?value:[];
  return <fieldset className="space-y-2"><legend className="text-sm font-medium">{f.rotulo}</legend>{(f.opcoes||[]).map(o=><label key={o} className="flex items-center gap-2 text-sm border border-[#30353A] p-2 rounded-lg"><input type="checkbox" checked={list.includes(o)} onChange={e=>onChange(e.target.checked?[...list,o]:list.filter(x=>x!==o))}/>{cmPreviewLabel(o)}</label>)}</fieldset>;
 }
 return <div className="space-y-1">{title}{f.tipo==='selecao'?<select id={name} className={cmPreviewBox} value={value??''} onChange={e=>onChange(e.target.value)}><option value="">Selecione</option>{(f.opcoes||[]).map(o=><option key={o} value={o}>{cmPreviewLabel(o)}</option>)}</select>:f.tipo==='numero'?<input id={name} className={cmPreviewBox} type="number" value={value??''} min={f.minimo??f.minimo_exclusivo} max={f.maximo} step={f.inteiro?1:'any'} onChange={e=>onChange(e.target.value)}/>:f.tipo==='texto'?<textarea id={name} className={cmPreviewBox} rows={2} maxLength={500} placeholder="Preencher" value={value??''} onChange={e=>onChange(e.target.value)}/>:<p className="text-amber-200 text-xs">Tipo ainda não suportado: {f.tipo}</p>}{f.exige_texto_privacidade_aprovado&&<p className="text-xs text-amber-200">Política de privacidade pendente de aprovação. Esta opção não constitui consentimento real.</p>}</div>;
}

function cmValidateValue(f,v){
 const empty=v===undefined||v===null||v===''||(Array.isArray(v)&&v.length===0);
 if(empty)return f.obrigatorio?'Preenchimento obrigatório.':null;
 switch(f.tipo){
  case 'numero': {const n=Number(v); if((typeof v!=='number'&&typeof v!=='string')||String(v).trim()===''||!Number.isFinite(n)||(f.inteiro&&!Number.isInteger(n))||(f.minimo!=null&&n<f.minimo)||(f.maximo!=null&&n>f.maximo)||(f.minimo_exclusivo!=null&&n<=f.minimo_exclusivo))return 'Informe um número dentro dos limites do campo.';break;}
  case 'selecao': if(!(f.opcoes||[]).includes(v))return 'Selecione uma opção válida.';break;
  case 'texto': if(typeof v!=='string'||!v.trim()||v.length>500)return 'Informe um texto válido de até 500 caracteres.';break;
  case 'multipla': if(!Array.isArray(v)||new Set(v).size!==v.length||v.some(x=>!(f.opcoes||[]).includes(x)))return 'Opções inválidas.';break;
  case 'lista_objetos': if(!Array.isArray(v)||v.length>5||v.some(item=>!item||typeof item!=='object'||Array.isArray(item)||Object.keys(item).some(k=>!(f.campos||[]).some(s=>s.codigo===k))||(f.campos||[]).some(s=>cmValidateValue(s,item[s.codigo]))))return 'Confira os itens da lista.';break;
  default:return 'Tipo de campo não suportado.';
 }
 if(f.codigo==='autorizacao_dados_saude'&&v!=='sim')return 'Confirme que não está informando dados reais de saúde.';
 return null;
}
function cmValidateSteps(stages,answers){
 const errors={};for(const stage of stages)for(const q of stage.perguntas)for(const f of q.configuracao.campos||[]){if(cmPreviewVisible(f,answers)){const e=cmValidateValue(f,answers[f.codigo]);if(e)errors[f.codigo]=e;}}return errors;
}

function cmBetaNormalize(fields,answers){
 const out={};
 for(const f of fields){
  if(!cmPreviewVisible(f,answers))continue;
  const v=answers[f.codigo];
  if(v===undefined||v===null||v===''||(Array.isArray(v)&&v.length===0))continue;
  out[f.codigo]=f.tipo==='numero'?Number(v):f.tipo==='lista_objetos'?v.map(item=>cmBetaNormalize(f.campos||[],item)):f.tipo==='texto'?v.trim():v;
 }
 return out;
}
function CMBetaAluno({onSignOut,onLoaded,onSavedChange}){
 const [config,setConfig]=useState(null),[answers,setAnswers]=useState({}),[step,setStep]=useState(0),[busy,setBusy]=useState(true),[message,setMessage]=useState(''),[errors,setErrors]=useState({}),[saved,setSaved]=useState(false),[review,setReview]=useState(false),[retry,setRetry]=useState(0);
 useEffect(()=>{let active=true;setBusy(true);setMessage('');setConfig(null);setAnswers({});setStep(0);setReview(false);setErrors({});setSaved(false);
  (async()=>{try{
   const c=await supabase.rpc('cm_beta_anamnese',{p_acao:'config'});if(c.error)throw c.error;
   if(c.data?.versao!=='0.1.0-rascunho'||c.data.coleta_autorizada!==false||c.data.geracao_autorizada!==false||!Array.isArray(c.data.etapas)||c.data.etapas.length!==8)throw new Error('Configuração inválida.');
   const r=await supabase.rpc('cm_beta_anamnese',{p_acao:'consultar'});if(r.error)throw r.error;
   if(r.data?.modo!=='beta_teste_editavel'||r.data.geracao_autorizada!==false||r.data.publicacao_autorizada!==false)throw new Error('Resposta inválida.');
   if(active){setConfig(c.data);setAnswers(r.data.respostas||{});setSaved(r.data.registro_salvo===true);onLoaded?.(r.data.registro_salvo===true);}
  }catch(e){if(active)setMessage('Não foi possível carregar o questionário. Confira seu acesso e tente novamente.');}finally{if(active)setBusy(false);}})();return()=>{active=false;};
 },[retry]);
 const fields=config?.etapas.flatMap(s=>s.perguntas.flatMap(q=>q.configuracao.campos||[]))||[];
 const change=(code,v)=>{setAnswers(old=>{const a={...old,[code]:v};for(const f of fields)if(!cmPreviewVisible(f,a))delete a[f.codigo];return a;});setErrors({});setReview(false);setMessage('');};
 const next=()=>{const issues=cmValidateSteps(step===7?config.etapas:[config.etapas[step]],answers);setErrors(issues);if(Object.keys(issues).length){const first=config.etapas.findIndex(s=>s.perguntas.some(q=>(q.configuracao.campos||[]).some(f=>issues[f.codigo])));if(first>=0)setStep(first);return;}if(step===7)setReview(true);else setStep(x=>x+1);};
 const act=async(action)=>{if(busy)return;setBusy(true);setMessage('');try{
  const args={p_acao:action};if(action==='salvar'){const issues=cmValidateSteps(config.etapas,answers);if(Object.keys(issues).length){setErrors(issues);setReview(false);throw new Error('Revise os campos obrigatórios.');}args.p_respostas=cmBetaNormalize(fields,answers);}
  const {data,error}=await supabase.rpc('cm_beta_anamnese',args);if(error)throw error;
  if(data?.modo!=='beta_teste_editavel'||data.acao!==action||data.geracao_autorizada!==false||data.publicacao_autorizada!==false||data.coleta_real_autorizada!==false||data.registro_salvo!==(action==='salvar'))throw new Error('Resposta inesperada');
  setSaved(data.registro_salvo);setAnswers(data.respostas||{});setErrors({});setReview(action==='salvar');if(action==='limpar')setStep(0);
  setMessage(action==='salvar'?'Respostas salvas com sucesso.':'Registro excluído.');
  onSavedChange?.(data.registro_salvo===true,action);
 }catch(e){setMessage(e?.code==='22023'?'O servidor rejeitou os campos. Revise as respostas.':'Não foi possível concluir. Confira a conexão e a autorização.');}finally{setBusy(false);}};
 return <main className="flex-1 min-h-0 overflow-y-auto p-5 space-y-4"><div className="flex justify-between gap-2 items-center"><p className="text-xs font-bold text-[#D8B46B]">QUESTIONÁRIO</p><button type="button" className={cmPreviewBtn} onClick={onSignOut}>Sair</button></div><h2 className="text-xl font-bold">Sua anamnese</h2><p className="text-sm text-[#A3A8AD]">O tratamento de dados reais de saúde ainda não está autorizado. Preencha sem informar dados reais de saúde ou de terceiros.</p>{message&&<p role="status" className="text-sm text-[#D8B46B]">{message}</p>}{!config?(busy?<p>Carregando...</p>:<button className={cmPreviewBtn} onClick={()=>setRetry(x=>x+1)}>Tentar novamente</button>):<><div className="flex flex-wrap gap-2"><button className={cmPreviewBtn} disabled={busy} onClick={()=>setRetry(x=>x+1)}>Consultar salvo</button><button className={cmPreviewBtn} disabled={busy||!saved} onClick={()=>{if(window.confirm('Excluir as respostas desta conta?'))act('limpar');}}>Excluir respostas</button></div>{saved&&<p className="text-xs text-[#D8B46B]">Questionário salvo nesta conta.</p>}{review?<section className="border border-[#434A50] rounded-lg p-4 space-y-3"><h3 className="font-semibold">Confira suas respostas</h3><p className="text-sm">Salve o questionário preenchido. O salvamento não constitui avaliação clínica nem consentimento para uso de dados reais de saúde.</p><button className="w-full bg-[#D8B46B] text-[#14171A] rounded-lg p-3 font-bold disabled:opacity-50" disabled={busy} onClick={()=>act('salvar')}>Salvar respostas</button><button className={cmPreviewBtn} disabled={busy} onClick={()=>setReview(false)}>Editar respostas</button></section>:<><p className="text-sm text-[#A3A8AD]">Etapa {step+1} de 8</p><div className="h-2 rounded-full bg-[#30353A] overflow-hidden"><div className="h-full bg-[#D8B46B]" style={{width:`${(step+1)*12.5}%`}}/></div><h3 className="font-semibold">{config.etapas[step].titulo_etapa}</h3><fieldset disabled={busy} className="space-y-3">{config.etapas[step].perguntas.flatMap(q=>q.configuracao.campos||[]).filter(f=>cmPreviewVisible(f,answers)).map(f=><div key={f.codigo} className="p-3 bg-[#1B1E22] border border-[#30353A] rounded-lg"><CampoPreview field={f} id="beta" value={answers[f.codigo]} onChange={v=>change(f.codigo,v)}/>{errors[f.codigo]&&<p role="alert" className="text-xs text-red-300 mt-2">{errors[f.codigo]}</p>}</div>)}</fieldset><div className="flex justify-between"><button className={cmPreviewBtn} disabled={busy||step===0} onClick={()=>setStep(x=>x-1)}>Voltar</button><button className="bg-[#D8B46B] text-[#14171A] rounded-lg px-4 py-2 font-bold" disabled={busy} onClick={next}>{step===7?'Validar respostas':'Próxima etapa'}</button></div></>}</>}</main>;
}


// 10B.2 — Navegação beta. Não monta as telas legadas nem chama endpoints de geração.
const CM_BETA_TABS=[
 {id:'inicio',label:'Início',Icon:HomeIcon},
 {id:'chat',label:'Chat',Icon:MessageCircle},
 {id:'treino',label:'Treino',Icon:Dumbbell},
 {id:'dieta',label:'Dieta',Icon:Utensils},
 {id:'evolucao',label:'Evolução',Icon:TrendingUp},
 {id:'planos',label:'Planos',Icon:CreditCard}
];
// Área do aluno: solicitações e atendimento persistidos, sem geração demonstrativa.
const cmPedidoLabel={solicitada:'Solicitação enviada',recebida:'Recebida pela equipe',cancelada:'Cancelada'};
const cmAreaCard='rounded-xl border border-[#30353A] bg-[#1B1E22] p-4 space-y-3';
const cmAreaPrimary='w-full rounded-lg bg-[#D8B46B] text-[#14171A] p-3 font-bold disabled:opacity-40';
function CMAtendimentoMensagens({messages,admin=false}){
 return <div className="space-y-3">{!messages.length&&<p className="text-sm text-[#A3A8AD]">Nenhuma mensagem enviada.</p>}{messages.map(m=><article key={m.id} className={`rounded-xl border border-[#434A50] p-3 ${m.origem===(admin?'equipe':'aluno')?'ml-8 bg-[#292E33]':'mr-8 bg-[#1B1E22]'}`}><p className="text-xs text-[#D8B46B]">{m.origem==='aluno'?(admin?'Aluno':'Você'):m.origem==='assistente'?'Assistente CM':(admin?'Você / equipe':'Equipe')} · {new Date(m.criada_em).toLocaleString('pt-BR')}</p><p className="whitespace-pre-wrap break-words text-sm mt-1">{m.mensagem}</p></article>)}</div>;
}
// Chat de conversa livre; histórico restrito à conta autenticada.
function CMChatConversacional(){
 const [messages,setMessages]=useState([]),[pending,setPending]=useState(false),[draft,setDraft]=useState(''),[sending,setSending]=useState(false),[ready,setReady]=useState(false),[error,setError]=useState(''),[allow,setAllow]=useState(false);
 const mounted=useRef(false),lock=useRef(false),scroll=useRef(null),retry=useRef(null),follow=useRef(true);
 const lastId=messages.at(-1)?.id;
 async function load(action='consultar',params={}){
  if(lock.current){if(action==='enviar'&&mounted.current)setError('A conversa está atualizando. Toque em enviar novamente.');return false;}lock.current=true;
  if(action==='enviar'){setSending(true);setError('');follow.current=true;}
  try{const {data,error:err}=await supabase.rpc('cm_chat_conversa_cm',{p_acao:action,...params});if(err)throw err;if(!Array.isArray(data?.mensagens)||typeof data.pendente!=='boolean')throw new Error('Resposta inválida');
   if(mounted.current){setMessages(data.mensagens);setPending(data.pendente);setReady(true);setError('');if(action==='enviar'){setDraft('');retry.current=null;}}
   return true;
  }catch(e){if(mounted.current)setError(e?.code==='22023'?'Aguarde a resposta anterior ou o limite de mensagens.':'Não foi possível conectar ao chat. Tente novamente.');return false;}
  finally{lock.current=false;if(mounted.current)setSending(false);}
 }
 useEffect(()=>{mounted.current=true;load();const timer=setInterval(()=>{if(document.visibilityState==='visible')load();},3000);return()=>{mounted.current=false;clearInterval(timer);};},[]);
 useEffect(()=>{if(follow.current&&scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight;},[lastId,pending]);
 async function send(e){e?.preventDefault();const text=draft.trim();if(!text||sending||!ready||(!allow||pending))return;
  const key=JSON.stringify([text,'ia']);if(retry.current?.key!==key)retry.current={key,id:crypto.randomUUID()};
  await load('enviar',{p_mensagem:text,p_requisicao:retry.current.id,p_canal:'ia',p_consentimento:allow});
 }
 const fmtDate=x=>new Date(x).toLocaleDateString('pt-BR');
 const fmtTime=x=>new Date(x).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
 return <section className="flex flex-col flex-1 min-h-0 bg-[#06271C]" translate="no">
  <header className="shrink-0 px-4 py-3 bg-[#103C2D] border-b border-[#B99B60]/30 flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-[#B99B60] text-[#06271C] flex items-center justify-center"><MessageCircle size={23}/></div><div className="flex-1 min-w-0"><h2 className="font-bold">Assistente CM</h2><p className="text-xs text-white/70">{pending?'Preparando resposta…':'Inteligência artificial'}</p></div><button type="button" aria-label="Atualizar conversa" onClick={()=>load()} className="p-2 text-[#D8B46B]"><RefreshCw size={19}/></button></header>
  <div ref={scroll} onScroll={e=>{const x=e.currentTarget;follow.current=x.scrollHeight-x.scrollTop-x.clientHeight<120;}} role="log" aria-label="Histórico de conversa" aria-live="polite" className="flex-1 min-h-0 overflow-y-auto px-3 py-4 space-y-2" style={{backgroundImage:'radial-gradient(#B99B6015 1px, transparent 1px)',backgroundSize:'19px 19px'}}>
   {!ready&&!error&&<p className="text-center text-sm text-white/70">Carregando conversa…</p>}
   {ready&&!messages.length&&<div className="mx-auto max-w-sm rounded-xl bg-[#103C2D] border border-[#B99B60]/30 p-4 text-sm"><p className="font-semibold text-[#D8B46B]">Olá! Como você está hoje?</p><p className="mt-2">Pergunte sobre seu treino de hoje, sua dieta, como solicitar mudanças, sua evolução ou qualquer função do aplicativo.</p></div>}
   {messages.map((m,i)=>{const own=m.origem==='aluno';return <React.Fragment key={m.id}>{(i===0||fmtDate(messages[i-1].criada_em)!==fmtDate(m.criada_em))&&<div className="text-center my-3"><span className="rounded-md bg-[#103C2D] px-3 py-1 text-xs text-white/70">{fmtDate(m.criada_em)}</span></div>}<div className={`flex ${own?'justify-end':'justify-start'}`}><article className={`max-w-[86%] rounded-xl px-3 py-2 shadow-sm ${own?'bg-[#235B43] rounded-tr-sm':'bg-[#183B30] rounded-tl-sm'}`}>{!own&&<p className="text-xs font-semibold text-[#D8B46B] mb-1">{m.origem==='equipe'?'Equipe CEM':'Assistente CM'}</p>}<p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{m.mensagem}</p><p className="flex justify-end items-center gap-1 mt-1 text-[10px] text-white/60">{fmtTime(m.criada_em)}{own&&<Check size={12} aria-label="Salva no servidor"/>}</p></article></div></React.Fragment>;})}
   {pending&&<div className="inline-flex items-center gap-2 rounded-xl bg-[#183B30] px-3 py-2 text-sm text-white/70"><LoaderCircle className="animate-spin" size={15}/> Preparando resposta…</div>}
  </div>
  <div className="shrink-0 border-t border-[#B99B60]/25 bg-[#103C2D] p-2 space-y-2">
   {error&&<p role="alert" className="text-xs text-red-200 px-1">{error}</p>}
   {!allow&&<label className="flex items-start gap-2 text-xs text-white/80 px-1"><input type="checkbox" checked={allow} onChange={e=>setAllow(e.target.checked)} className="mt-1"/><span>Autorizo o processamento pela OpenAI desta conversa, do histórico enviado à IA e, quando necessário, dos meus planejamentos publicados e informações operacionais da minha conta para responder às minhas perguntas. Não são enviados a anamnese completa nem as medidas corporais. Não envie informações clínicas ou identificadores pessoais no chat.</span></label>}
   {allow&&<p className="text-[11px] text-white/65 px-1">Consulta suas fichas publicadas e orienta sobre o app. Não altera prescrições. <button type="button" className="underline" onClick={()=>setAllow(false)}>Desativar envio à IA</button></p>}
   <form className="flex items-end gap-2" onSubmit={send}><textarea aria-label="Digite sua mensagem" placeholder="Digite uma mensagem…" rows={1} maxLength={1000} value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();send();}}} className="flex-1 min-w-0 resize-none rounded-2xl bg-[#06271C] border border-[#B99B60]/25 px-4 py-3 text-sm outline-none focus:border-[#B99B60]"/><button aria-label="Enviar mensagem" type="submit" disabled={!ready||sending||!draft.trim()||(!allow||pending)} className="shrink-0 rounded-full bg-[#D8B46B] text-[#06271C] w-11 h-11 flex items-center justify-center disabled:opacity-40">{sending?<LoaderCircle size={20} className="animate-spin"/>:<Send size={20}/>}</button></form>
  </div>
 </section>;
}

// Acompanhamento baseado exclusivamente nos registros persistidos da conta.
const cmConquistasLabels={primeiro_registro:'Primeiro registro',tres_dias:'Três dias registrados',sete_dias:'Sete dias registrados',primeiro_treino:'Primeiro exercício registrado',primeira_alimentacao:'Primeiro alimento registrado'};
function CMAcompanhamento({compact=false}){
 const [data,setData]=useState(null),[busy,setBusy]=useState(false),[err,setErr]=useState('');
 const alive=useRef(false),lock=useRef(false);
 async function load(){if(lock.current)return;lock.current=true;setBusy(true);setErr('');try{const {data:d,error:e}=await supabase.rpc('cm_aluno_acompanhamento');if(e)throw e;if(!d?.resumo||!Array.isArray(d.ultimos_7_dias)||d.ultimos_7_dias.length!==7||!Array.isArray(d.conquistas)||d.progressao_automatica!==false)throw new Error('Resposta inválida');if(alive.current)setData(d);}catch(e){if(alive.current){setData(null);setErr('Não foi possível consultar seus registros.');}}finally{lock.current=false;if(alive.current)setBusy(false);}}
 useEffect(()=>{alive.current=true;load();return()=>{alive.current=false;};},[]);
 const r=data?.resumo,ach=data?.conquistas||[];
 return <section className={cmAreaCard}><div className="flex justify-between items-center gap-2"><h3 className="font-semibold text-lg">Sua evolução em movimento</h3><button type="button" disabled={busy} className={cmPreviewBtn} onClick={load}>{busy?'Consultando…':'Atualizar'}</button></div>{err&&<p role="alert" className="text-sm text-red-200">{err}</p>}{r&&<><div className="grid grid-cols-2 gap-2">{[['Dias com registro (7 dias)',r.dias_ultimos_7],['Dias registrados no total',r.dias_com_registro],['Exercícios registrados hoje',r.exercicios_hoje],['Alimentos registrados hoje',r.alimentos_hoje]].map(([label,value])=><div key={label} className="rounded-lg border border-[#434A50] p-3"><p className="text-xs text-[#A3A8AD]">{label}</p><p className="text-2xl font-bold text-[#D8B46B]">{value}</p></div>)}</div><div><p className="text-sm font-semibold mb-2">Últimos 7 dias</p><div className="grid grid-cols-7 gap-1">{data.ultimos_7_dias.map(d=>{const recorded=Number(d.treino)+Number(d.alimentacao)>0;return <div key={d.dia} className="flex flex-col items-center gap-1"><span className={`flex items-center justify-center rounded-full w-7 h-7 border ${recorded?'bg-[#D8B46B] text-[#14171A] border-[#D8B46B]':'border-[#434A50] text-[#A3A8AD]'}`} aria-label={d.dia+(recorded?' com registro':' sem registro')}>{recorded?<Check size={15}/>: '·'}</span><span className="text-[10px]">{d.dia.slice(8,10)}/{d.dia.slice(5,7)}</span></div>;})}</div></div><div className="space-y-2"><h4 className="font-semibold">Conquistas <span className="text-xs text-[#D8B46B]">{ach.filter(x=>x.obtida).length}/{ach.length}</span></h4>{ach.filter(x=>!compact||x.obtida).map(x=><div key={x.codigo} className="flex items-center gap-2 text-sm"><span className={x.obtida?'text-[#D8B46B]':'text-[#858B91]'}>{x.obtida?'★':'☆'}</span>{cmConquistasLabels[x.codigo]||x.codigo}</div>)}{compact&&!ach.some(x=>x.obtida)&&<p className="text-xs text-[#A3A8AD]">Suas conquistas aparecem quando você registra atividades ou refeições de uma ficha publicada.</p>}</div>{!compact&&<p className="text-xs text-[#A3A8AD]">Histórico: {r.dias_treino} dia(s) com exercício registrado e {r.dias_alimentacao} dia(s) com alimentação registrada. São registros feitos por você, não metas de frequência, avaliação clínica ou mudança de nível. Dias de descanso fazem parte da rotina.</p>}</>}</section>;
}

function CMBetaShell({tab,setTab,email,onSignOut}){
 const [saved,setSaved]=useState(null),[data,setData]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState(''),[draft,setDraft]=useState('');
 const firstLoad=useRef(true),alive=useRef(false),running=useRef(false);

 async function run(action='consultar',extra={},silent=false){
  if(running.current)return false;running.current=true;if(!silent){setBusy(true);setError('');setNotice('');}
  try{const {data:d,error:e}=await supabase.rpc('cm_aluno_area',{p_acao:action,...extra});if(e)throw e;if(!d||!Array.isArray(d.solicitacoes)||!Array.isArray(d.mensagens)||!Array.isArray(d.catalogo)||d.publicacao_autorizada!==false)throw new Error('Resposta inesperada.');if(alive.current){setData(d);setSaved(d.anamnese_salva===true);if(action==='solicitar')setNotice('Solicitação enviada à equipe.');if(action==='cancelar')setNotice('Solicitação cancelada.');if(action==='mensagem'){setDraft('');setNotice('Mensagem enviada.');}}return true;}
  catch(e){if(alive.current)setError(e?.code==='22023'?'Confira os dados obrigatórios ou tente novamente em instantes.':'Não foi possível concluir a operação. Tente novamente.');return false;}
  finally{running.current=false;if(alive.current)setBusy(false);}
 }
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;};},[]);
 useEffect(()=>{if(tab!=='questionario'&&tab!=='chat')run();},[tab]);
 const onLoaded=has=>{setSaved(has);if(firstLoad.current){firstLoad.current=false;if(!has)setTab(t=>t==='inicio'?'questionario':t);}};
 const onSavedChange=(has,action)=>{setSaved(has);if(action==='salvar')setTab('inicio');run();};
 const questionButton=<button type="button" className={cmAreaPrimary} onClick={()=>setTab('questionario')}>{saved?'Consultar ou editar anamnese':'Preencher anamnese'}</button>;
 const statusFor=dom=>data?.solicitacoes.find(x=>x.dominio===dom);
 const requestPanel=dom=>{const req=statusFor(dom),active=req&&req.status!=='cancelada',needEval=dom==='treino'&&data?.avaliacoes===0;return <section className={cmAreaCard}><h3 className="font-semibold">{dom==='treino'?'Solicitar planejamento de treino':'Solicitar planejamento alimentar'}</h3><p className="text-sm text-[#A3A8AD]">{active?cmPedidoLabel[req.status]:'Nenhum planejamento disponibilizado para sua conta.'}</p>{active&&data?.[dom==='treino'?'preparacao_treino':'preparacao_dieta']&&<p className="text-sm text-[#D8B46B]">{cmPrepLabel[data[dom==='treino'?'preparacao_treino':'preparacao_dieta']]||'Em análise pela equipe'}</p>}{active?<><p className="text-xs text-[#A3A8AD]">Enviado em {new Date(req.criada_em).toLocaleString('pt-BR')}. O recebimento não equivale a aprovação profissional.</p><button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>{if(window.confirm('Cancelar esta solicitação?'))run('cancelar',{p_dominio:dom});}}>Cancelar solicitação</button></>:!saved?<button type="button" className={cmAreaPrimary} onClick={()=>setTab('questionario')}>Completar anamnese</button>:needEval?<button type="button" className={cmAreaPrimary} onClick={()=>setTab('evolucao')}>Registrar avaliação</button>:<button type="button" className={cmAreaPrimary} disabled={busy||!data} onClick={()=>run('solicitar',{p_dominio:dom})}>Enviar solicitação</button>}<button type="button" className={cmPreviewBtn} onClick={()=>setTab('chat')}>Conversar com o assistente</button></section>;};
 return <>
  <div className={tab==='questionario'?'flex-1 min-h-0 flex flex-col':'hidden'} aria-hidden={tab!=='questionario'}><CMBetaAluno onSignOut={onSignOut} onLoaded={onLoaded} onSavedChange={onSavedChange}/></div>
  {tab!=='questionario'&&<main className={tab==='chat'?'flex-1 min-h-0 flex flex-col overflow-hidden':'flex-1 min-h-0 overflow-y-auto p-5 space-y-4'}>
   {error&&<p role="alert" className="text-sm text-red-200">{error}</p>}{notice&&<p role="status" className="text-sm text-[#D8B46B]">{notice}</p>}
   {tab==='inicio'&&<><h2 className="text-2xl font-bold">Seu resumo diário</h2><section className={cmAreaCard}><h3 className="font-semibold">Sua anamnese</h3><p className="text-sm text-[#A3A8AD]">{saved===null?'Carregando…':saved?'Questionário preenchido.':'Complete seu questionário.'}</p>{questionButton}</section><CMBetaEvolution key="resumo-evolucao" compact onNavigate={()=>setTab('evolucao')}/><CMAcompanhamento key="acompanhamento-inicio" compact/><CMJornadaAluno key="jornada-inicio" compact onQuestionario={()=>setTab('questionario')} onAvaliacao={()=>setTab('evolucao')}/><section className={cmAreaCard}><h3 className="font-semibold">Seus planejamentos</h3>{['treino','dieta'].map(dom=><button key={dom} type="button" className={cmPreviewBtn+' w-full text-left'} onClick={()=>setTab(dom)}>{dom==='treino'?'Treino':'Alimentação'} · {statusFor(dom)?cmPedidoLabel[statusFor(dom).status]:'Sem solicitação'}</button>)}</section></>}
   {tab==='perfil'&&<><h2 className="text-xl font-bold">Meu perfil</h2><section className={cmAreaCard}><p className="text-sm break-all">{email}</p>{questionButton}<button type="button" className={cmPreviewBtn} onClick={onSignOut}>Sair da conta</button></section></>}
   {tab==='evolucao'&&<><CMBetaEvolution key="evolucao-completa"/><CMAcompanhamento key="acompanhamento-evolucao"/></>}
   {(tab==='treino'||tab==='dieta')&&<><h2 className="text-xl font-bold">{tab==='treino'?'Meu treino':'Minha alimentação'}</h2>{tab==='treino'&&<CMJornadaAluno key="jornada-treino" onQuestionario={()=>setTab('questionario')} onAvaliacao={()=>setTab('evolucao')}/>}<CMPlanosPublicados key={tab} dominio={tab}/>{!data?<p className="text-sm">{busy?'Carregando…':'Não foi possível carregar.'}</p>:requestPanel(tab)}<button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>run()}>Atualizar</button></>}
   {tab==='chat'&&<CMChatConversacional/>}
   {tab==='planos'&&<CMCatalogoComercial/>}
  </main>}
  <nav className="shrink-0 border-t border-[#30353A] flex bg-[#111316] px-1 pt-1 pb-[env(safe-area-inset-bottom)]" aria-label="Menu principal">{CM_BETA_TABS.map(({id,label,Icon})=><button type="button" key={id} onClick={()=>setTab(id)} aria-current={tab===id?'page':undefined} className={`min-w-0 flex-1 flex flex-col justify-center items-center min-h-[60px] gap-1 border-t-2 text-[10px] ${tab===id?'border-[#D8B46B] text-[#D8B46B]':'border-transparent text-[#858B91]'}`}><Icon size={19}/><span className="truncate max-w-full">{label}</span></button>)}</nav>
 </>;
}
// Preparação documental vinculada à solicitação do aluno.
const cmPrepLabel={pendente:'Na fila de preparação',processando:'Preparando referências',referencias_prontas:'Referências prontas para análise profissional',falhou:'Preparação interrompida; equipe deve revisar'};
function CMPrepararTreino({aluno}){
 const [data,setData]=useState(null),[nivel,setNivel]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const alive=useRef(false),running=useRef(false);
 async function carregar(escolha=null){if(running.current)return;running.current=true;setBusy(true);setError('');try{const {data:d,error:e}=await supabase.rpc('cm_equipe_preparar_treino',{p_aluno:aluno,p_nivel:escolha});if(e)throw e;if(!d||!Array.isArray(d.niveis)||d.publicacao_autorizada!==false)throw new Error('Resposta inválida');if(alive.current){setData(d);if(escolha)setNivel(escolha);}}catch(e){if(alive.current)setError(e?.code==='22023'?'Confira a solicitação e os dados necessários.':'Não foi possível preparar as referências.');}finally{running.current=false;if(alive.current)setBusy(false);}}
 useEffect(()=>{alive.current=true;carregar();return()=>{alive.current=false;};},[aluno]);
 const status=data?.preparacao?.status, bloqueado=status==='pendente'||status==='processando';
 useEffect(()=>{if(!bloqueado)return;const timer=setInterval(()=>carregar(),5000);return()=>clearInterval(timer);},[bloqueado,aluno]);
 return <div className="space-y-2"><h4 className="font-semibold text-sm">Preparação do treino</h4><p className="text-xs text-[#A3A8AD]">Selecione um nível apenas como referência documental para análise. Isso não classifica o aluno nem prescreve exercícios.</p>{error&&<p role="alert" className="text-red-200 text-sm">{error}</p>}{data&&<><label className="block text-sm">Nível de referência<select className={cmPreviewBox} value={nivel} onChange={e=>setNivel(e.target.value)} disabled={busy||bloqueado}><option value="">Selecione</option>{data.niveis.map(n=><option key={n.codigo} value={n.codigo} disabled={!n.disponivel}>{n.nome}{!n.disponivel?' — análise manual':''}</option>)}</select></label>{nivel&&data.niveis.find(n=>n.codigo===nivel)?.notas?.length>0&&<details><summary className="cursor-pointer text-xs text-[#D8B46B]">Atenção: pontos da metodologia para revisão</summary>{data.niveis.find(n=>n.codigo===nivel).notas.map((n,i)=><p key={i} className="text-xs text-[#D8B46B]">{n}</p>)}</details>}<button type="button" className={cmAreaPrimary} disabled={busy||bloqueado||!nivel} onClick={()=>carregar(nivel)}>Preparar referências com IA</button>{status&&<p className="text-sm" role="status">{cmPrepLabel[status]||status}</p>}{status==='referencias_prontas'&&<details open><summary className="cursor-pointer text-sm text-[#D8B46B]">Referências selecionadas</summary><p className="text-xs text-[#A3A8AD]">Referências de {data.niveis.find(n=>n.codigo===data.preparacao.nivel_codigo)?.nome||data.preparacao.nivel_codigo}. Material não prescritivo.</p><ul className="space-y-1">{data.preparacao.referencias?.map(r=><li key={r.id} className="text-sm">{r.nome} · {r.grupo.replace(':',' / ')} <span className="text-xs text-[#A3A8AD]">(PDF treino, p. {r.fonte?.pagina_inicio}–{r.fonte?.pagina_fim})</span></li>)}</ul></details>}</>}<button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>carregar()}>Atualizar preparação</button></div>;
}

function CMPrepararDieta({aluno}){
 const [data,setData]=useState(null),[fase,setFase]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const alive=useRef(false),running=useRef(false);
 async function carregar(escolha=null){if(running.current)return;running.current=true;setBusy(true);setError('');try{const {data:d,error:e}=await supabase.rpc('cm_equipe_preparar_dieta',{p_aluno:aluno,p_fase:escolha});if(e)throw e;if(!d||!Array.isArray(d.fases)||d.publicacao_autorizada!==false)throw new Error('Resposta inválida');if(alive.current){setData(d);if(escolha)setFase(escolha);}}catch(e){if(alive.current)setError(e?.code==='22023'?'Confira a solicitação e os dados necessários.':'Não foi possível preparar as referências.');}finally{running.current=false;if(alive.current)setBusy(false);}}
 useEffect(()=>{alive.current=true;carregar();return()=>{alive.current=false;};},[aluno]);
 const status=data?.preparacao?.status, bloqueado=status==='pendente'||status==='processando';
 useEffect(()=>{if(!bloqueado)return;const timer=setInterval(()=>carregar(),5000);return()=>clearInterval(timer);},[bloqueado,aluno]);
 return <div className="space-y-2"><h4 className="font-semibold text-sm">Preparação alimentar</h4><p className="text-xs text-[#A3A8AD]">Selecione uma fase apenas como referência documental para análise. Isso não determina a fase clínica do aluno nem prescreve uma dieta.</p>{error&&<p role="alert" className="text-red-200 text-sm">{error}</p>}{data&&<><label className="block text-sm">Fase de referência<select className={cmPreviewBox} value={fase} onChange={e=>setFase(e.target.value)} disabled={busy||bloqueado}><option value="">Selecione</option>{data.fases.map(n=><option key={n.codigo} value={n.codigo} disabled={!n.disponivel}>{n.nome}{!n.disponivel?' — análise manual':''}</option>)}</select></label><p className="text-xs text-[#A3A8AD]">GET V a VII exigem análise manual da ampliação alimentar prevista nos PDFs.</p><button type="button" className={cmAreaPrimary} disabled={busy||bloqueado||!fase} onClick={()=>carregar(fase)}>Preparar referências com IA</button>{status&&<p className="text-sm" role="status">{cmPrepLabel[status]||status}</p>}{status==='referencias_prontas'&&<details open><summary className="cursor-pointer text-sm text-[#D8B46B]">Referências selecionadas</summary><p className="text-xs text-[#A3A8AD]">Referências de {data.fases.find(n=>n.codigo===data.preparacao.fase_codigo)?.nome||data.preparacao.fase_codigo}. Material não prescritivo.</p><ul className="space-y-1">{data.preparacao.referencias?.map(r=><li key={r.id} className="text-sm"><details><summary className="cursor-pointer">{r.nome} · {r.grupo.replaceAll('_',' ')} <span className="text-xs text-[#A3A8AD]">(PDF alimentação, p. {r.fonte?.pagina})</span></summary><p className="text-xs text-[#D8B46B]">Dados documentais não validados; não representam porções prescritas.</p>{!r.referencias_nutricionais?.length&&<p className="text-xs">Sem referência quantitativa.</p>}{r.referencias_nutricionais?.map(n=><div key={n.codigo} className="mt-2 rounded border border-[#434A50] p-2 text-xs"><p>PDF p. {n.pagina} · {n.quantidade_referencia==null?'Porção não informada':`${n.quantidade_referencia} ${n.unidade}`}</p>{Object.entries(n.nutrientes||{}).length?Object.entries(n.nutrientes).map(([k,v])=><p key={k}>{k.replaceAll('_',' ')}: {v}</p>):<p>Nutrientes não informados.</p>}{n.observacao&&<p>{n.observacao}</p>}</div>)}</details></li>)}</ul></details>}</>}<button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>carregar()}>Atualizar preparação</button></div>;
}

function CMEquipeAtendimento(){
 const [data,setData]=useState(null),[selected,setSelected]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[draft,setDraft]=useState(''),[aba,setAba]=useState('treino');
 const running=useRef(false),alive=useRef(false);
 async function run(acao='listar',aluno=null,extra={}){if(running.current)return;running.current=true;setBusy(true);setError('');try{const {data:d,error:e}=await supabase.rpc('cm_equipe_atendimento',{p_acao:acao,p_aluno:aluno,...extra});if(e)throw e;if(!d||!Array.isArray(d.contas)||!Array.isArray(d.solicitacoes)||!Array.isArray(d.mensagens))throw new Error('Resposta inesperada');if(alive.current){setData(d);setSelected(aluno||'');if(acao==='responder')setDraft('');}}catch(e){if(alive.current)setError('Não foi possível carregar ou atualizar o atendimento.');}finally{running.current=false;if(alive.current)setBusy(false);}}
 useEffect(()=>{alive.current=true;run();return()=>{alive.current=false;};},[]);
 function abrirAluno(aluno,dominio='treino'){
  if(busy)return;
  if(selected&&selected!==aluno&&!window.confirm('Trocar de aluno? Alterações ainda não salvas na ficha atual serão descartadas.'))return;
  setDraft('');setAba(dominio);run(aluno?'consultar':'listar',aluno||null);
 }
 const pedidos=data?.solicitacoes||[];
 const alunoAtual=data?.contas.find(c=>c.user_id===selected);
 const dominios=[['treino','Treino',Dumbbell],['dieta','Alimentação',Utensils]];
 return <section className="space-y-4">
  <div className="flex justify-between items-center gap-2"><h3 className="font-semibold">{selected?'Planejamentos do aluno':'Fila de atendimento'}</h3><button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>run(selected?'consultar':'listar',selected||null)}>{busy?'Atualizando…':'Atualizar'}</button></div>
  {error&&<p role="alert" className="text-red-200 text-sm">{error}</p>}
  {!data&&busy&&<p className="text-sm text-[#A3A8AD]">Carregando alunos…</p>}
  {data&&<>
   <label className="block text-sm">Aluno<select className={cmPreviewBox} value={selected} disabled={busy} onChange={e=>abrirAluno(e.target.value)}><option value="">Todos os alunos</option>{data.contas.map(c=><option key={c.user_id} value={c.user_id}>{c.email||c.user_id}{c.ultima_mensagem?' · tem mensagens':''}</option>)}</select></label>
   {!selected?<>
    <p className="text-xs text-[#A3A8AD]">Selecione um aluno ou abra uma solicitação para elaborar a ficha.</p>
    {!pedidos.length&&<p className="text-sm">Nenhuma solicitação.</p>}
    {pedidos.map(p=><button key={p.user_id+p.dominio} type="button" disabled={busy} className="w-full text-left rounded-xl border border-[#434A50] bg-[#1B1E22] p-3 space-y-1 hover:border-[#D8B46B] disabled:opacity-50" onClick={()=>abrirAluno(p.user_id,p.dominio)}><div className="flex items-center gap-2">{p.dominio==='treino'?<Dumbbell size={17} className="text-[#D8B46B]"/>:<Utensils size={17} className="text-[#D8B46B]"/>}<strong className="flex-1 text-sm">{p.dominio==='treino'?'Treino':'Alimentação'}</strong><span className="text-xs text-[#D8B46B]">Abrir →</span></div><p className="text-xs break-all">{data.contas.find(c=>c.user_id===p.user_id)?.email||p.user_id}</p><p className="text-xs text-[#A3A8AD]">{cmPedidoLabel[p.status]||p.status} · {new Date(p.criada_em).toLocaleDateString('pt-BR')}</p></button>)}
   </>:<div key={selected} className="space-y-3">
    <div className="rounded-xl border border-[#434A50] bg-[#1B1E22] p-3"><p className="text-xs text-[#A3A8AD]">Aluno selecionado</p><p className="font-semibold break-all">{alunoAtual?.email||selected}</p></div>
    <div className="grid grid-cols-2 gap-2" aria-label="Área de atendimento">
     {dominios.map(([id,label,Icon])=>{const p=pedidos.find(x=>x.user_id===selected&&x.dominio===id);return <button key={id} type="button" aria-pressed={aba===id} onClick={()=>setAba(id)} className={`rounded-xl border p-3 text-left ${aba===id?'border-[#D8B46B] bg-[#D8B46B] text-[#14171A]':'border-[#434A50] bg-[#1B1E22]'}`}><span className="flex items-center gap-2 font-semibold text-sm"><Icon size={17}/>{label}</span><span className={`block text-xs mt-1 ${aba===id?'text-[#373123]':'text-[#A3A8AD]'}`}>{p?(cmPedidoLabel[p.status]||p.status):'Sem solicitação'}</span></button>})}
    </div>
    <div className="grid grid-cols-2 gap-2">{[['jornada','Dados e classificação'],['mensagens','Mensagens']].map(([id,label])=><button key={id} type="button" aria-pressed={aba===id} className={`${cmPreviewBtn} ${aba===id?'border-[#D8B46B] bg-[#302A20]':''}`} onClick={()=>setAba(id)}>{label}</button>)}</div>
    {dominios.map(([id,label])=>{const p=pedidos.find(x=>x.user_id===selected&&x.dominio===id);return <div key={id} hidden={aba!==id}>
     {p?<article className={cmAreaCard}><div className="flex items-center justify-between gap-2"><div><h3 className="font-semibold">{label}</h3><p className="text-xs text-[#A3A8AD]">{cmPedidoLabel[p.status]||p.status} · {new Date(p.criada_em).toLocaleDateString('pt-BR')}</p></div>{p.status==='solicitada'&&<button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>run('receber',p.user_id,{p_dominio:id})}>Receber</button>}</div>
      <CMEditorProfissional key={p.user_id+id+p.criada_em} aluno={p.user_id} dominio={id} preparacao={p.status!=='cancelada'?(id==='treino'?<CMPrepararTreino key={p.user_id+p.criada_em} aluno={p.user_id}/>:<CMPrepararDieta key={p.user_id+p.criada_em} aluno={p.user_id}/>):null}/>
     </article>:<section className={cmAreaCard}><h3 className="font-semibold">{label}</h3><p className="text-sm text-[#A3A8AD]">O aluno ainda não enviou uma solicitação nesta área.</p></section>}
    </div>})}
    <div hidden={aba!=='jornada'}><CMJornadaAluno aluno={selected}/></div>
    <div hidden={aba!=='mensagens'}><section className={cmAreaCard}><h3 className="font-semibold">Mensagens do aluno</h3><CMAtendimentoMensagens messages={data.mensagens} admin/><form className="space-y-2" onSubmit={e=>{e.preventDefault();if(draft.trim())run('responder',selected,{p_mensagem:draft.trim()});}}><label htmlFor="cm-equipe-msg" className="text-sm">Resposta administrativa</label><textarea id="cm-equipe-msg" className={cmPreviewBox} rows={3} maxLength={1000} required value={draft} onChange={e=>setDraft(e.target.value)}/><button className={cmAreaPrimary} disabled={busy||!draft.trim()}>Enviar resposta</button></form></section></div>
   </div>}
  </>}
 </section>;
}

// 10C: medidas fictícias por conta beta. Sem prescrição ou classificação clínica.
const CM_EV_FIELDS=[
 ['peso_kg','Peso (kg)',25,350,true],['altura_cm','Altura (cm)',90,240,true],
 ['pescoco_cm','Circunferência do pescoço (cm)',10,100,false],
 ['cintura_escapular_cm','Circunferência escapular (cm)',20,300,false],
 ['cintura_pelvica_cm','Circunferência pélvica (cm)',20,300,false]
];
const cmBetaDate=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const cmEvEmpty=()=>({data_avaliacao:cmBetaDate(),...Object.fromEntries(CM_EV_FIELDS.map(([k])=>[k,'']))});
const cmEvFormat=(v)=>v==null?'—':Number(v).toLocaleString('pt-BR',{maximumFractionDigits:2});
const cmEvDate=(s)=>s.split('-').reverse().join('/');
function cmEvPayload(form){
 const d=form.data_avaliacao;
 if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||d<'2000-01-01'||d>cmBetaDate()||!Number.isFinite(Date.parse(d+'T00:00:00Z'))||new Date(d+'T00:00:00Z').toISOString().slice(0,10)!==d)throw new Error('Informe uma data válida, não futura.');
 const dados={};
 for(const [k,label,min,max,required] of CM_EV_FIELDS){
  const raw=String(form[k]??'').trim().replace(',','.');
  if(!raw){if(required)throw new Error('Preencha '+label+'.');dados[k]=null;continue;}
  const n=Number(raw);
  if(!/^\d+(\.\d{1,2})?$/.test(raw)||!Number.isFinite(n)||n<min||n>max)throw new Error('Confira '+label+' ('+min+' a '+max+', até duas casas decimais).');
  dados[k]=n;
 }
 return {p_data:d,p_dados:dados};
}
function CMBetaWeightChart({rows}){
 const values=rows.slice(0,12).reverse();if(values.length<2)return <p className="text-sm text-[#A3A8AD]">Cadastre duas datas para visualizar o gráfico.</p>;
 const min=Math.min(...values.map(r=>Number(r.peso_kg))),max=Math.max(...values.map(r=>Number(r.peso_kg)));
 const span=Math.max(max-min,1);const x=i=>30+i*260/(values.length-1);const y=r=>105-(Number(r.peso_kg)-min)/span*80;
 return <div><svg viewBox="0 0 320 130" role="img" aria-label="Gráfico de peso, em ordem cronológica, até 12 registros" className="w-full h-auto"><line x1="25" y1="110" x2="295" y2="110" stroke="#434A50"/><polyline points={values.map((r,i)=>`${x(i)},${y(r)}`).join(' ')} fill="none" stroke="#D8B46B" strokeWidth="2.5"/>{values.map((r,i)=><circle key={r.data_avaliacao} cx={x(i)} cy={y(r)} r="3.5" fill="#D8B46B"><title>{cmEvDate(r.data_avaliacao)}: {cmEvFormat(r.peso_kg)} kg</title></circle>)}</svg><div className="flex justify-between text-xs text-[#A3A8AD]"><span>{cmEvDate(values[0].data_avaliacao)}</span><span>{cmEvDate(values.at(-1).data_avaliacao)}</span></div><p className="text-xs text-[#A3A8AD] mt-2">Até 12 registros recentes, espaçados por ordem de registro. Faixa: {cmEvFormat(min)}–{cmEvFormat(max)} kg.</p></div>;
}
function CMBetaEvolution({compact=false,onNavigate}){
 const [rows,setRows]=useState([]),[ready,setReady]=useState(false),[hasAnamnese,setHasAnamnese]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState(''),[form,setForm]=useState(cmEvEmpty),[editing,setEditing]=useState(null),[deleteDate,setDeleteDate]=useState(null);
 const alive=useRef(false);
 const apply=data=>{if(data?.modo!=='beta_medidas_ficticias'||!Array.isArray(data.registros)||['geracao_autorizada','promocao_autorizada','publicacao_autorizada','coleta_real_autorizada'].some(k=>data[k]!==false))throw new Error('Retorno inesperado do servidor.');setRows(data.registros);setHasAnamnese(data.anamnese_salva===true);setReady(true);};
 async function run(action,args={}){
  setBusy(true);setError('');setNotice('');
  try{const {data,error:err}=await supabase.rpc('cm_beta_evolucao',{p_acao:action,...args});if(err)throw err;if(!alive.current)return;apply(data);if(action==='salvar'){setForm(cmEvEmpty());setEditing(null);setNotice('Avaliação salva.');}if(action==='excluir'){setDeleteDate(null);setForm(cmEvEmpty());setEditing(null);setNotice('Registro excluído.');}}
  catch(err){if(alive.current)setError(err.message||'Não foi possível acessar a evolução.');}
  finally{if(alive.current)setBusy(false);}
 }
 useEffect(()=>{alive.current=true;run('listar');return()=>{alive.current=false;};},[]);
 const latest=rows[0],first=rows.at(-1),diff=latest&&first?Number(latest.peso_kg)-Number(first.peso_kg):0;
 const summary=<div className="grid grid-cols-2 gap-2">{[['Último peso',latest?cmEvFormat(latest.peso_kg)+' kg':'—'],['Variação desde o início',rows.length>1?(diff>0?'+':'')+cmEvFormat(diff)+' kg':'—'],['IMC descritivo',latest?cmEvFormat(latest.imc):'—'],['Registros',rows.length]].map(([k,v])=><div key={k} className="rounded-lg border border-[#30353A] p-3"><p className="text-xs text-[#A3A8AD]">{k}</p><p className="font-bold text-[#D8B46B] mt-1">{v}</p></div>)}</div>;
 async function save(e){e.preventDefault();setError('');try{const payload=cmEvPayload(form);if(!editing&&rows.some(r=>r.data_avaliacao===payload.p_data))throw new Error('Já existe um registro nesta data. Use Editar no histórico.');await run('salvar',payload);}catch(err){setError(err.message);}}
 return <section className="space-y-3">
  <div className="flex items-center justify-between gap-2"><h2 className="font-bold text-xl">{compact?'Sua evolução':'Avaliações e evolução'}</h2><button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>run('listar')}>Atualizar</button></div>
  {error&&<p role="alert" className="text-sm text-red-200 break-words">{error}</p>}{notice&&<p role="status" className="text-sm text-[#D8B46B]">{notice}</p>}
  {!ready?<p className="text-sm text-[#A3A8AD]">{busy?'Consultando histórico…':'Não foi possível carregar. Tente atualizar.'}</p>:<>{summary}{latest&&<p className="text-xs text-[#A3A8AD]">Última avaliação: {cmEvDate(latest.data_avaliacao)}. IMC apenas descritivo, sem diagnóstico.</p>}{compact?<button type="button" className={cmPreviewBtn+' w-full'} onClick={onNavigate}>Abrir avaliações e histórico</button>:<>
   <div className="rounded-xl border border-[#30353A] bg-[#1B1E22] p-4 space-y-2"><h3 className="font-semibold">Histórico do peso</h3><CMBetaWeightChart rows={rows}/></div>
   <form onSubmit={save} className="rounded-xl border border-[#30353A] bg-[#1B1E22] p-4 space-y-3"><h3 className="font-semibold">{editing?'Editar avaliação':'Nova avaliação'}</h3><p className="text-xs text-[#A3A8AD]">Ainda não informe medidas reais de saúde. O IMC é apenas descritivo.</p>{!hasAnamnese&&<p className="text-sm text-amber-200">Salve a anamnese antes de cadastrar medidas.</p>}
    <label className="block text-sm">Data<input className="block w-full mt-1 rounded-lg bg-[#14171A] border border-[#434A50] p-2" type="date" required min="2000-01-01" max={cmBetaDate()} disabled={busy||!!editing||!hasAnamnese} value={form.data_avaliacao} onChange={e=>setForm(f=>({...f,data_avaliacao:e.target.value}))}/></label>
    {CM_EV_FIELDS.map(([k,label,min,max,required])=><label key={k} className="block text-sm">{label}{!required&&' (opcional)'}<input className="block w-full mt-1 rounded-lg bg-[#14171A] border border-[#434A50] p-2" type="text" inputMode="decimal" required={required} maxLength={8} placeholder={`${min}–${max}`} disabled={busy||!hasAnamnese} value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))}/></label>)}
    <button disabled={busy||!hasAnamnese} type="submit" className="w-full rounded-lg bg-[#D8B46B] text-[#14171A] font-bold p-3 disabled:opacity-40">{busy?'Processando…':editing?'Salvar alteração':'Salvar avaliação'}</button>{editing&&<button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>{setEditing(null);setForm(cmEvEmpty());}}>Cancelar edição</button>}
   </form>
   <h3 className="font-semibold">Avaliações registradas</h3>{!rows.length&&<p className="text-sm text-[#A3A8AD]">Nenhuma avaliação cadastrada.</p>}{rows.map(r=><article key={r.data_avaliacao} className="rounded-xl border border-[#30353A] p-3 space-y-2"><div className="flex justify-between"><strong>{cmEvDate(r.data_avaliacao)}</strong><span className="text-[#D8B46B]">{cmEvFormat(r.peso_kg)} kg</span></div><p className="text-xs text-[#A3A8AD]">Altura: {cmEvFormat(r.altura_cm)} cm · IMC: {cmEvFormat(r.imc)}</p>{CM_EV_FIELDS.slice(2).filter(([k])=>r[k]!=null).map(([k,label])=><p key={k} className="text-xs text-[#A3A8AD]">{label}: {cmEvFormat(r[k])}</p>)}<div className="flex gap-2"><button type="button" disabled={busy||!hasAnamnese} className={cmPreviewBtn} onClick={()=>{setEditing(r.data_avaliacao);setForm({data_avaliacao:r.data_avaliacao,...Object.fromEntries(CM_EV_FIELDS.map(([k])=>[k,r[k]==null?'':String(r[k])]))});setNotice('Edite os campos no formulário acima.');}}>Editar</button><button type="button" disabled={busy} className={cmPreviewBtn} onClick={()=>setDeleteDate(r.data_avaliacao)}>Excluir</button></div>{deleteDate===r.data_avaliacao&&<div className="space-y-2"><p className="text-sm">Excluir definitivamente esta avaliação?</p><button type="button" disabled={busy} className={cmPreviewBtn} onClick={()=>run('excluir',{p_data:r.data_avaliacao})}>Confirmar exclusão</button> <button type="button" disabled={busy} className={cmPreviewBtn} onClick={()=>setDeleteDate(null)}>Cancelar</button></div>}</article>)}
   <p className="text-xs text-[#A3A8AD]">Histórico de até 100 datas por conta. Não calcula gordura corporal nem libera progressão automática.</p>
  </>}</>}
 </section>;
}

// Planejamentos de autoria profissional: nenhuma geração clínica automática.
const cmProfessionalStates={rascunho:'Rascunho',aprovado:'Aprovado',publicado:'Publicado',retirado:'Retirado'};
// Fichas estruturadas: parâmetros definidos pelo responsável, não pela IA.
const cmFichaPrefix='CEM_V1:';
const cmFichaItem=(dom,nome='')=>dom==='treino'?{nome,series:'',repeticoes:'',intervalo:'',orientacao:''}:{nome,porcao:'',orientacao:''};
const cmFichaNova=dom=>({versao:1,dominio:dom,sessoes:[{titulo:'',agenda:'',itens:[cmFichaItem(dom)]}]});
const cmFichaSerializar=f=>cmFichaPrefix+JSON.stringify(f);
function cmFichaParse(s){try{if(typeof s!=='string'||!s.startsWith(cmFichaPrefix))return null;const f=JSON.parse(s.slice(cmFichaPrefix.length));return f?.versao===1&&['treino','dieta'].includes(f.dominio)&&Array.isArray(f.sessoes)?f:null;}catch{return null;}}
function cmFichaValida(s,dom){const f=cmFichaParse(s);if(!s.startsWith(cmFichaPrefix))return !!s.trim()&&s.length<=16000;if(!f||f.dominio!==dom||s.length>16000||f.sessoes.length<1||f.sessoes.length>14)return false;const valid=(v,max)=>typeof v==='string'&&v.trim().length>0&&v.length<=max;const keys=dom==='treino'?['nome','series','repeticoes','intervalo']:['nome','porcao'];return f.sessoes.reduce((a,x)=>a+(x.itens?.length||0),0)<=100&&f.sessoes.every(x=>valid(x.titulo,100)&&typeof x.agenda==='string'&&x.agenda.length<=100&&Array.isArray(x.itens)&&x.itens.length>=1&&x.itens.length<=30&&x.itens.every(y=>keys.every(k=>valid(y[k],150))&&typeof y.orientacao==='string'&&y.orientacao.length<=500));}
// Organiza referências já selecionadas pelo motor; não define parâmetros clínicos.
function cmMontarReferencias(dominio,refs,nomes,destinos){
 if(!['treino','dieta'].includes(dominio)||!Array.isArray(refs)||!refs.length||refs.length>100||!Array.isArray(nomes)||nomes.length<1||nomes.length>14||!Array.isArray(destinos)||destinos.length!==refs.length)throw new Error('Confira a estrutura da ficha.');
 const labels=nomes.map(n=>n.trim());if(labels.some(n=>!n||n.length>100)||new Set(labels.map(n=>n.toLocaleLowerCase('pt-BR'))).size!==labels.length)throw new Error('Informe nomes distintos para as sessões ou refeições.');
 const sessoes=labels.map(titulo=>({titulo,agenda:'',itens:[]}));
 refs.forEach((r,i)=>{const j=destinos[i];if(!Number.isInteger(j)||j<0||j>=labels.length||typeof r.nome!=='string'||!r.nome.trim()||r.nome.length>150)throw new Error('Distribua todas as referências.');const a=sessoes[j].itens;if(a.some(x=>x.nome===r.nome))return;if(a.length>=30)throw new Error('Máximo de 30 itens por sessão.');a.push(cmFichaItem(dominio,r.nome));});
 if(sessoes.some(s=>!s.itens.length))throw new Error('Cada sessão ou refeição deve ter ao menos uma referência.');
 return {versao:1,dominio,sessoes};
}
function cmAplicarParametros(ficha,si,values){
 const f=JSON.parse(JSON.stringify(ficha));if(!f.sessoes?.[si])throw new Error('Sessão inválida.');
 const keys=f.dominio==='treino'?['series','repeticoes','intervalo']:[];
 const entries=keys.filter(k=>typeof values[k]==='string'&&values[k].trim()).map(k=>[k,values[k].trim()]);
 if(!entries.length||entries.some(([,v])=>v.length>150))throw new Error('Informe os parâmetros definidos na avaliação.');
 for(const i of f.sessoes[si].itens)for(const [k,v] of entries)if(!String(i[k]||'').trim())i[k]=v;
 return f;
}
function CMFichaEditor({dominio,aluno,conteudo,setConteudo}){
 const f=cmFichaParse(conteudo);const [refs,setRefs]=useState([]),[busy,setBusy]=useState(false),[err,setErr]=useState('');const [selected,setSelected]=useState([]);
 const [organizar,setOrganizar]=useState(false),[nomes,setNomes]=useState(''),[destinos,setDestinos]=useState({}),[lotes,setLotes]=useState({});
 const treino=dominio==='treino',kind=treino?'Sessão':'Refeição';
 if(!f)return <label className="block text-sm">Planejamento anterior (texto)<textarea className={cmPreviewBox} required rows={10} maxLength={16000} value={conteudo} onChange={e=>setConteudo(e.target.value)}/></label>;
 function update(fn){const next=JSON.parse(JSON.stringify(f));fn(next);setConteudo(cmFichaSerializar(next));}
 async function carregarRefs(){setBusy(true);setErr('');try{const {data,error}=await supabase.rpc(treino?'cm_equipe_preparar_treino':'cm_equipe_preparar_dieta',{p_aluno:aluno});if(error)throw error;const r=data?.preparacao?.referencias;if(!Array.isArray(r)||!r.length){setRefs([]);setErr('Ainda não existem referências preparadas para esta solicitação.');return;}setRefs(r.filter(x=>typeof x.nome==='string'&&x.nome.trim().length>0&&x.nome.length<=150));setSelected([]);setOrganizar(false);setDestinos({});setNomes('');}catch(e){setErr(e.message||'Não foi possível consultar referências.');}finally{setBusy(false);}}

 function addSelected(si){const names=[...new Set(refs.filter((_,i)=>selected.includes(i)).map(r=>r.nome))];const current=f.sessoes[si].itens;const empty=current.length===1&&Object.values(current[0]).every(v=>!v);const additions=names.filter(n=>!current.some(it=>it.nome===n));if(!additions.length)return;const total=f.sessoes.reduce((n,x)=>n+x.itens.length,0);if(current.length-(empty?1:0)+additions.length>30||total-(empty?1:0)+additions.length>100){setErr('Selecione menos referências: limite de itens da ficha atingido.');return;}update(x=>{if(empty)x.sessoes[si].itens=[];x.sessoes[si].itens.push(...additions.map(n=>cmFichaItem(dominio,n)));});setSelected([]);setErr('Referências adicionadas. Complete os parâmetros individuais antes de salvar.');}
 function montar(){try{const labels=nomes.split('\n').map(x=>x.trim()).filter(Boolean);const next=cmMontarReferencias(dominio,refs,labels,refs.map((_,i)=>destinos[i]===undefined?-1:Number(destinos[i])));const preenchida=f.sessoes.some(s=>s.titulo||s.agenda||s.itens.some(i=>Object.values(i).some(Boolean)));if(preenchida&&!window.confirm('Substituir o conteúdo em edição pela nova organização? O planejamento salvo não será alterado até salvar.'))return;setConteudo(cmFichaSerializar(next));setOrganizar(false);setLotes({});setErr('Estrutura montada. Confira a distribuição e preencha os parâmetros individuais.');}catch(e){setErr(e.message);}}
 function aplicar(si){try{setConteudo(cmFichaSerializar(cmAplicarParametros(f,si,lotes[si]||{})));setErr('Parâmetros aplicados somente aos campos vazios desta sessão.');}catch(e){setErr(e.message);}}
 const labels=nomes.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,14);
 const campos=treino?[['nome','Exercício'],['series','Séries'],['repeticoes','Repetições'],['intervalo','Intervalo']]:[['nome','Alimento / preparação'],['porcao','Porção']];
 return <div className="space-y-3"><p className="text-xs text-[#A3A8AD]">Revise a ficha gerada e ajuste somente o necessário. Campos PENDENTE exigem definição pelo profissional antes da aprovação.</p><button type="button" className={cmPreviewBtn} disabled={busy} onClick={carregarRefs}>{busy?'Consultando…':'Consultar referências preparadas pela IA'}</button>{refs.length>0&&<button type="button" className={cmPreviewBtn} onClick={()=>setOrganizar(v=>!v)}>{organizar?'Fechar organização':'Montar ficha com as referências da IA'}</button>}{organizar&&<section className="rounded-lg border border-[#B99B60] p-3 space-y-3"><h5 className="font-semibold">Organizar referências</h5><p className="text-xs text-[#A3A8AD]">Defina os nomes e a distribuição conforme a avaliação do aluno. As referências não são uma prescrição pronta.</p><label className="block text-sm">{treino?'Sessões':'Refeições'} (uma por linha)<textarea className={cmPreviewBox} rows={4} maxLength={1500} value={nomes} onChange={e=>{setNomes(e.target.value);setDestinos({});}}/></label>{refs.map((r,i)=><label key={r.id||i} className="block text-sm">{r.nome}{r.grupo&&<small className="block text-[#A3A8AD]">{r.grupo.replaceAll('_',' ')}</small>}<select className={cmPreviewBox} value={destinos[i]??''} onChange={e=>setDestinos(old=>({...old,[i]:e.target.value===''?undefined:Number(e.target.value)}))}><option value="">Selecione {kind.toLowerCase()}</option>{labels.map((l,j)=><option value={j} key={j}>{l}</option>)}</select></label>)}<button type="button" className={cmAreaPrimary} disabled={!labels.length||refs.some((_,i)=>destinos[i]===undefined)} onClick={montar}>Montar ficha editável</button></section>}{err&&<p role="status" className="text-xs text-[#D8B46B]">{err}</p>}{f.sessoes.map((s,si)=><section key={si} className="rounded-lg border border-[#434A50] p-3 space-y-3"><div className="flex items-center justify-between gap-2"><h5 className="font-semibold">{kind} {si+1}</h5><button type="button" disabled={f.sessoes.length===1} className={cmPreviewBtn} onClick={()=>{setLotes({});update(x=>x.sessoes.splice(si,1));}}>Remover</button></div><label className="block text-sm">Nome da {kind.toLowerCase()}<input required maxLength={100} className={cmPreviewBox} value={s.titulo} onChange={e=>update(x=>{x.sessoes[si].titulo=e.target.value;})}/></label><label className="block text-sm">{treino?'Dias / organização semanal':'Horário / organização'} (opcional)<input className={cmPreviewBox} maxLength={100} value={s.agenda} onChange={e=>update(x=>{x.sessoes[si].agenda=e.target.value;})}/></label>{refs.length>0&&<details><summary className="text-sm text-[#D8B46B] cursor-pointer">Adicionar referência nesta {kind.toLowerCase()}</summary><div className="flex flex-wrap gap-1 pt-2">{refs.map((r,i)=><label key={r.id||i} className="flex items-start gap-2 border border-[#434A50] rounded-lg p-2 text-xs"><input type="checkbox" checked={selected.includes(i)} onChange={e=>setSelected(old=>e.target.checked?[...old,i]:old.filter(x=>x!==i))}/><span>{r.nome}{r.grupo&&<small className="block text-[#A3A8AD]">{r.grupo.replaceAll('_',' ')}</small>}</span></label>)}<button type="button" className={cmPreviewBtn} disabled={!selected.length} onClick={()=>addSelected(si)}>Adicionar {selected.length||''} selecionado(s) nesta {kind.toLowerCase()}</button><button type="button" className={cmPreviewBtn} onClick={()=>setSelected([])}>Limpar seleção</button></div></details>}{treino&&<details className="rounded-lg border border-[#434A50] p-2"><summary className="cursor-pointer text-sm text-[#D8B46B]">Preencher parâmetros da sessão em lote</summary><p className="text-xs text-[#A3A8AD]">Use apenas parâmetros definidos pelo responsável. Campos já preenchidos serão preservados.</p>{[['series','Séries'],['repeticoes','Repetições'],['intervalo','Intervalo']].map(([k,label])=><label className="block text-sm" key={k}>{label}<input className={cmPreviewBox} maxLength={150} value={lotes[si]?.[k]||''} onChange={e=>setLotes(old=>({...old,[si]:{...old[si],[k]:e.target.value}}))}/></label>)}<button type="button" className={cmPreviewBtn} onClick={()=>aplicar(si)}>Aplicar aos campos vazios</button></details>}{s.itens.map((it,ii)=><div key={ii} className="rounded-lg bg-[#14171A] border border-[#30353A] p-3 space-y-2"><div className="flex justify-between"><span className="text-xs text-[#D8B46B]">Item {ii+1}</span><button type="button" disabled={s.itens.length===1} className={cmPreviewBtn} onClick={()=>update(x=>x.sessoes[si].itens.splice(ii,1))}>Remover</button></div><div className={treino?'grid grid-cols-3 gap-2':'grid grid-cols-1 gap-2'}>{campos.map(([k,label])=><label key={k} className={`block text-xs min-w-0 ${k==='nome'&&treino?'col-span-3':''}`}>{label}<input required className={cmPreviewBox} maxLength={150} value={it[k]} onChange={e=>update(x=>{x.sessoes[si].itens[ii][k]=e.target.value;})}/></label>)}</div><label className="block text-sm">Orientação adicional (opcional)<textarea className={cmPreviewBox} rows={2} maxLength={500} value={it.orientacao} onChange={e=>update(x=>{x.sessoes[si].itens[ii].orientacao=e.target.value;})}/></label></div>)}<button type="button" className={cmPreviewBtn} disabled={s.itens.length>=30} onClick={()=>update(x=>x.sessoes[si].itens.push(cmFichaItem(dominio)))}>+ {treino?'Adicionar exercício':'Adicionar alimento'}</button></section>)}<button type="button" className={cmPreviewBtn} disabled={f.sessoes.length>=14} onClick={()=>update(x=>x.sessoes.push({titulo:'',agenda:'',itens:[cmFichaItem(dominio)]}))}>+ Adicionar {kind.toLowerCase()}</button>{!cmFichaValida(conteudo,dominio)&&<p className="text-xs text-[#A3A8AD]">Preencha os campos obrigatórios de todas as sessões antes de salvar. Limite: 100 itens e 16 mil caracteres.</p>}</div>;
}
function CMFichaLeitura({conteudo}){const f=cmFichaParse(conteudo);if(!f)return <div className="whitespace-pre-wrap break-words text-sm leading-relaxed">{conteudo}</div>;return <div className="space-y-3">{f.sessoes.map((s,i)=><div key={i} className="space-y-2 border border-[#434A50] rounded-lg p-3"><h5 className="font-semibold text-[#D8B46B]">{s.titulo}</h5>{s.agenda&&<p className="text-xs">{s.agenda}</p>}{s.itens.map((it,j)=><div key={j} className="text-sm border-t border-[#30353A] pt-2"><b>{it.nome}</b><p>{f.dominio==='treino'?`Séries: ${it.series} · Repetições: ${it.repeticoes} · Intervalo: ${it.intervalo}`:`Porção: ${it.porcao}`}</p>{it.orientacao&&<p className="text-xs text-[#A3A8AD]">{it.orientacao}</p>}</div>)}</div>)}</div>;}
function CMFichaExecucao({plano}){
 const f=cmFichaParse(plano.conteudo);const [data,setData]=useState(null),[draft,setDraft]=useState({}),[busy,setBusy]=useState(false),[err,setErr]=useState('');const lock=useRef(false),alive=useRef(false);
 async function run(acao='consultar',si=null,ii=null,vals={}){if(lock.current)return;lock.current=true;setBusy(true);setErr('');try{const args={p_plano:plano.id,p_acao:acao};if(si!==null){args.p_sessao=si;args.p_item=ii;}if(acao==='registrar'&&f.dominio==='treino'){for(const [field,param,max] of [['carga','p_carga',1000],['rep','p_repeticoes',1000],['ser','p_series',100]]){const v=vals[field];if(v==null||v==='')continue;const n=Number(v);if(!Number.isFinite(n)||n<0||n>max||(field!=='carga'&&!Number.isInteger(n)))throw new Error('Confira os valores registrados.');args[param]=n;}}const {data:d,error:e}=await supabase.rpc('cm_execucao_ficha',args);if(e)throw e;if(!Array.isArray(d?.registros)||typeof d.dia!=='string')throw new Error('Resposta inválida');if(alive.current){setData(d);if(acao!=='consultar')setDraft(old=>{const next={...old};delete next[`${si}:${ii}`];return next;});}}catch(e){if(alive.current)setErr(e.message||'Não foi possível registrar.');}finally{lock.current=false;if(alive.current)setBusy(false);}}
 useEffect(()=>{alive.current=true;if(f)run();return()=>{alive.current=false;};},[plano.id]);
 if(!f)return <CMFichaLeitura conteudo={plano.conteudo}/>;
 const hoje=data?.registros.filter(r=>r.dia===data.dia)||[],treino=f.dominio==='treino';
 return <div className="space-y-4">{err&&<p role="alert" className="text-red-200 text-sm">{err}</p>}<div className="flex items-center justify-between"><span className="text-xs text-[#A3A8AD]">{data?`Registro de hoje: ${data.dia.split('-').reverse().join('/')}`:busy?'Carregando registros…':'Registros indisponíveis'}</span><button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>run()}>Atualizar registros</button></div>{f.sessoes.map((s,si)=><section key={si} className="space-y-3 rounded-lg border border-[#434A50] p-3"><div className="flex justify-between gap-2"><h5 className="font-semibold text-[#D8B46B]">{s.titulo}</h5>{data&&<span className="text-xs">{hoje.filter(r=>r.sessao===si).length}/{s.itens.length} registrados hoje</span>}</div>{s.agenda&&<p className="text-xs text-[#A3A8AD]">{s.agenda}</p>}{s.itens.map((it,ii)=>{const k=`${si}:${ii}`,done=hoje.find(r=>r.sessao===si&&r.item===ii),past=data?.registros.find(r=>r.dia!==data.dia&&r.sessao===si&&r.item===ii),v=draft[k]||{};return <article key={ii} className="border-t border-[#30353A] pt-3 space-y-2"><div className="flex items-center gap-2"><b className="flex-1">{it.nome}</b>{done&&<Check size={18} className="text-[#D8B46B]"/>}</div><p className="text-sm">{treino?`Séries: ${it.series} · Repetições: ${it.repeticoes} · Intervalo: ${it.intervalo}`:`Porção: ${it.porcao}`}</p>{it.orientacao&&<p className="text-xs text-[#A3A8AD]">{it.orientacao}</p>}{treino&&past&&<p className="text-xs text-[#A3A8AD]">Último registro: {past.carga_kg??'—'} kg · {past.series??'—'} séries · {past.repeticoes??'—'} repetições.</p>}{done?<><p className="text-sm text-[#D8B46B]">Registrado hoje{treino?` · ${done.carga_kg??'—'} kg · ${done.series??'—'} séries · ${done.repeticoes??'—'} repetições`:''}</p><button type="button" className={cmPreviewBtn} disabled={busy||!data} onClick={()=>run('desmarcar',si,ii)}>Desfazer registro</button></>:<>{treino&&<div className="grid grid-cols-3 gap-2">{[['carga','Carga (kg)',1000,'any'],['ser','Séries feitas',100,'1'],['rep','Reps feitas',1000,'1']].map(([field,label,max,step])=><label key={field} className="text-xs">{label}<input type="number" min="0" max={max} step={step} className={cmPreviewBox} value={v[field]??''} onChange={e=>setDraft(old=>({...old,[k]:{...old[k],[field]:e.target.value}}))}/></label>)}</div>}<button type="button" className={cmPreviewBtn} disabled={busy||!data} onClick={()=>run('registrar',si,ii,v)}>{treino?'Registrar exercício realizado':'Registrar alimento consumido'}</button></>}</article>;})}</section>)}{data&&<details><summary className="text-sm text-[#D8B46B] cursor-pointer">Histórico desta ficha (últimos 30 dias)</summary><div className="space-y-2 pt-2">{data.registros.length?data.registros.map(r=><div key={`${r.dia}:${r.sessao}:${r.item}`} className="text-xs border-b border-[#30353A] pb-2">{r.dia.split('-').reverse().join('/')} · {f.sessoes[r.sessao]?.itens[r.item]?.nome||'Item'}{treino?` · ${r.carga_kg??'—'} kg · ${r.series??'—'} séries · ${r.repeticoes??'—'} reps`:''}</div>):<p className="text-xs">Nenhum registro ainda.</p>}</div></details>}</div>;
}

// Solicitações de substituição: o aluno não modifica parâmetros prescritos.
const cmSubMotivos={indisponivel:'Indisponibilidade',preferencia:'Preferência pessoal',dificuldade:'Dificuldade de execução ou adaptação',outro:'Outro motivo'};
const cmSubStatus={pendente:'Aguardando revisão',cancelada:'Cancelada',atendida:'Atendida',recusada:'Não aprovada'};
function CMSubstituicoes({dominio,plano=null,aluno=null,planos=[]}){
 const admin=!!aluno,f=cmFichaParse(plano?.conteudo),[pedidos,setPedidos]=useState(null),[alvo,setAlvo]=useState(''),[motivo,setMotivo]=useState('indisponivel'),[respostas,setRespostas]=useState({}),[busy,setBusy]=useState(false),[err,setErr]=useState(''),[notice,setNotice]=useState('');
 const live=useRef(false),lock=useRef(false);
 async function run(acao='consultar',args={}){if(lock.current)return;lock.current=true;setBusy(true);setErr('');setNotice('');try{const {data:d,error:e}=await supabase.rpc(admin?'cm_admin_substituicoes':'cm_aluno_substituicoes',{p_dominio:dominio,p_acao:acao,...(admin?{p_aluno:aluno}:{}),...args});if(e)throw e;if(!Array.isArray(d?.pedidos))throw new Error('Resposta inválida');if(live.current){setPedidos(d.pedidos);if(acao==='solicitar'){setAlvo('');setNotice('Solicitação registrada.');}else if(acao!=='consultar'){setNotice('Solicitação atualizada.');}}}catch(e){if(live.current)setErr(e?.message||'Não foi possível consultar as substituições.');}finally{lock.current=false;if(live.current)setBusy(false);}}
 useEffect(()=>{live.current=true;run();return()=>{live.current=false;};},[aluno,dominio,plano?.id]);
 const publicado=admin?planos.find(p=>p.status==='publicado'):null;
 function enviar(e){e.preventDefault();if(!f||!alvo)return;const [s,i]=alvo.split(':').map(Number);if(!f.sessoes[s]?.itens[i])return;run('solicitar',{p_plano:plano.id,p_sessao:s,p_item:i,p_motivo:motivo});}
 function decidir(p,acao){const resposta=(respostas[p.id]||'').trim();if(resposta.length<10)return;if(acao==='atender'&&(!publicado||publicado.id===p.plano_id))return;if(!window.confirm(acao==='atender'?'Confirma que a nova ficha publicada atende esta solicitação e foi revisada pelo responsável habilitado?':'Confirma a recusa da solicitação?'))return;run(acao,{p_pedido:p.id,p_resposta:resposta,p_confirmacao:true,...(acao==='atender'?{p_novo_plano:publicado.id}:{})});}
 return <section className="space-y-3 border-t border-[#434A50] pt-3"><div className="flex justify-between items-center gap-2"><h4 className="font-semibold">{admin?'Solicitações de substituição':'Substituições'}</h4><button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>run()}>Atualizar</button></div>{err&&<p role="alert" className="text-sm text-red-200">{err}</p>}{notice&&<p role="status" className="text-sm text-[#D8B46B]">{notice}</p>}{!admin&&f&&<form className="space-y-2" onSubmit={enviar}><label className="block text-sm">{dominio==='treino'?'Exercício':'Alimento'}<select required value={alvo} onChange={e=>setAlvo(e.target.value)} className={cmPreviewBox}><option value="">Selecione um item da ficha</option>{f.sessoes.map((s,si)=><optgroup key={si} label={s.titulo}>{s.itens.map((it,ii)=><option key={ii} value={`${si}:${ii}`} disabled={!!pedidos?.some(p=>p.status==='pendente'&&p.plano_id===plano.id&&p.sessao===si&&p.item===ii)}>{it.nome}</option>)}</optgroup>)}</select></label><label className="block text-sm">Motivo<select value={motivo} onChange={e=>setMotivo(e.target.value)} className={cmPreviewBox}>{Object.entries(cmSubMotivos).map(([k,v])=><option key={k} value={k}>{k==='indisponivel'?(dominio==='treino'?'Equipamento indisponível':'Alimento indisponível'):v}</option>)}</select></label><button className={cmAreaPrimary} disabled={busy||!alvo||!pedidos}>Solicitar substituição</button><p className="text-xs text-[#A3A8AD]">A mudança será disponibilizada após revisão e publicação. {dominio==='treino'?'Não execute um exercício que cause dor ou desconforto.':'Não consuma alimentos que você sabe que lhe causam reações adversas.'}</p></form>}{admin&&<p className="text-xs text-[#A3A8AD]">Para atender um pedido, elabore uma nova versão da ficha, revise e publique. Depois confirme o atendimento abaixo.</p>}{pedidos===null?busy?<p className="text-xs">Carregando…</p>:null:pedidos.length===0?<p className="text-sm text-[#A3A8AD]">Nenhuma solicitação de substituição.</p>:pedidos.map(p=><article key={p.id} className="rounded-lg border border-[#434A50] p-3 space-y-2"><div className="flex flex-wrap justify-between gap-2"><b className="text-sm break-words">{p.item_nome}</b><span className="text-xs text-[#D8B46B]">{cmSubStatus[p.status]||p.status}</span></div><p className="text-xs">{p.sessao_nome} · {cmSubMotivos[p.motivo]||p.motivo} · {new Date(p.criada_em).toLocaleDateString('pt-BR')}</p>{p.resposta&&<p className="text-sm whitespace-pre-wrap break-words">{p.resposta}</p>}{p.status==='pendente'&&(!admin?<button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>{if(window.confirm('Cancelar esta solicitação?'))run('cancelar',{p_pedido:p.id});}}>Cancelar solicitação</button>:<><label className="block text-sm">Justificativa da decisão<textarea className={cmPreviewBox} maxLength={2000} rows={2} value={respostas[p.id]||''} onChange={e=>setRespostas(old=>({...old,[p.id]:e.target.value}))}/></label><div className="flex flex-wrap gap-2"><button type="button" className={cmAreaPrimary} disabled={busy||!publicado||publicado.id===p.plano_id||new Date(publicado.publicado_em)<new Date(p.criada_em)||(respostas[p.id]||'').trim().length<10} onClick={()=>decidir(p,'atender')}>Confirmar substituição publicada</button><button type="button" className={cmPreviewBtn} disabled={busy||(respostas[p.id]||'').trim().length<10} onClick={()=>decidir(p,'recusar')}>Recusar</button></div></>)}</article>)}</section>;
}

function CMPlanosPublicados({dominio}){
 const [data,setData]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const alive=useRef(false),running=useRef(false);
 async function load(){if(running.current)return;running.current=true;setBusy(true);setError('');try{const {data:d,error:e}=await supabase.rpc('cm_aluno_planejamentos');if(e)throw e;if(!Array.isArray(d?.planos))throw new Error('Resposta inválida');if(alive.current)setData(d.planos);}catch(e){if(alive.current){setData(null);setError('Não foi possível consultar seu planejamento.');}}finally{running.current=false;if(alive.current)setBusy(false);}}
 useEffect(()=>{alive.current=true;load();return()=>{alive.current=false;};},[dominio]);
 const plano=data?.find(p=>p.dominio===dominio);
 return <section className={cmAreaCard}><div className="flex items-center justify-between gap-2"><h3 className="font-semibold">{dominio==='treino'?'Seu treino publicado':'Seu planejamento alimentar publicado'}</h3><button type="button" className={cmPreviewBtn} disabled={busy} onClick={load}>Atualizar</button></div>{error?<p role="alert" className="text-sm text-red-200">{error}</p>:busy&&!data?<p className="text-sm">Carregando…</p>:plano?<><h4 className="text-lg font-semibold text-[#D8B46B]">{plano.titulo}</h4><p className="text-xs text-[#A3A8AD]">Publicação: {plano.responsavel || 'Administração CEM'} · {new Date(plano.publicado_em).toLocaleDateString('pt-BR')}</p><CMFichaExecucao key={plano.id} plano={plano}/></>:data?<p className="text-sm text-[#A3A8AD]">Ainda não há planejamento publicado para sua conta.</p>:null}{data&&<CMSubstituicoes key={`${dominio}:${plano?.id||"sem-ficha"}`} dominio={dominio} plano={plano||null}/>}</section>;
}
// Modelos genericos reutilizaveis; nunca aprovam ou publicam uma ficha do aluno.
// Motor de rascunho por IA: apenas modelos completos revisados, pré-selecionados pelo responsável.
function CMGeracaoFichaIA({aluno,dominio,modelos,podeAplicar,disabled,onAplicar}){
 const [ids,setIds]=useState([]),[sessoes,setSessoes]=useState(''),[itens,setItens]=useState(''),[confirmado,setConfirmado]=useState(false),[tarefa,setTarefa]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const lock=useRef(false),alive=useRef(false);
 const ativo=['pendente','processando'].includes(tarefa?.status);
 async function run(acao='consultar',args={}){if(lock.current)return;lock.current=true;if(acao!=='consultar')setBusy(true);try{const {data,error:e}=await supabase.rpc('cm_geracao_ficha',{p_aluno:aluno,p_dominio:dominio,p_acao:acao,...args});if(e)throw e;if(data?.publicacao_automatica!==false)throw new Error('Resposta inválida');if(alive.current){setTarefa(data.tarefa);setError('');if(acao==='solicitar')setConfirmado(false);}}catch(e){if(alive.current)setError(e.message||'Não foi possível consultar a geração.');}finally{lock.current=false;if(alive.current)setBusy(false);}}
 useEffect(()=>{alive.current=true;run();const timer=setInterval(()=>run(),5000);return()=>{alive.current=false;clearInterval(timer);};},[aluno,dominio]);
 const opcoes=(modelos||[]).filter(m=>m.sessoes===Number(sessoes));const elegiveis=ids.filter(id=>opcoes.some(m=>m.id===id));
 async function abrir(){if(lock.current||!tarefa?.plano_id)return;lock.current=true;setBusy(true);try{const {data,error:e}=await supabase.rpc('cm_profissional_planejamento',{p_aluno:aluno,p_dominio:dominio,p_acao:'consultar'});if(e)throw e;const p=data?.planos?.find(x=>x.id===tarefa.plano_id&&x.status==='rascunho');if(!p)throw new Error('O rascunho não está mais disponível para edição.');if(alive.current)onAplicar(data,p);}catch(e){if(alive.current)setError(e.message);}finally{lock.current=false;if(alive.current)setBusy(false);}}
 return <div className="border-t border-[#434A50] pt-3 space-y-2"><h5 className="font-semibold text-[#D8B46B]">Gerar planejamento completo com IA</h5><p className="text-xs">Selecione somente modelos completos compatíveis com o aluno, após revisão. A IA escolhe a estrutura mais próxima da preferência e o servidor copia a ficha sem modificar parâmetros. Nenhum dado de saúde é enviado ao modelo.</p>{error&&<p role="alert" className="text-sm text-red-200">{error}</p>}{tarefa&&<p role="status" className="text-xs">{({pendente:'Na fila de geração',processando:'Preparando rascunho',concluido:'Rascunho gerado',falhou:'Não foi possível gerar',cancelado:'Solicitação cancelada'})[tarefa.status]||tarefa.status}{tarefa.motivo?` — ${tarefa.motivo}`:''}</p>}{tarefa?.status==='concluido'&&<button type="button" className={cmAreaPrimary} disabled={busy||disabled||!podeAplicar} onClick={abrir}>Abrir rascunho gerado</button>}{ativo?<button type="button" className={cmPreviewBtn} disabled={busy||disabled} onClick={()=>run('cancelar')}>Cancelar geração</button>:!modelos?.length?<p className="text-xs text-[#A3A8AD]">Cadastre um modelo revisado para habilitar a geração.</p>:!podeAplicar?<p className="text-xs text-[#A3A8AD]">Conclua a edição ou revisão em andamento antes de gerar outra ficha.</p>:<><label className="block text-sm">Quantidade de {dominio==='treino'?'sessões':'refeições'}<select className={cmPreviewBox} value={sessoes} onChange={e=>{setSessoes(e.target.value);setIds([]);setConfirmado(false);}}><option value="">Selecione</option>{[...new Set((modelos||[]).map(m=>m.sessoes))].sort((a,b)=>a-b).map(n=><option key={n} value={n}>{n}</option>)}</select></label><label className="block text-sm">Quantidade preferida de itens por sessão/refeição<input className={cmPreviewBox} type="number" min="1" max="30" step="1" value={itens} onChange={e=>setItens(e.target.value)}/></label>{opcoes.map(m=><label key={m.id} className="flex gap-2 items-start text-sm"><input type="checkbox" checked={ids.includes(m.id)} onChange={e=>{setIds(v=>e.target.checked?[...v,m.id]:v.filter(x=>x!==m.id));setConfirmado(false);}}/>{m.nome}</label>)}<label className="flex gap-2 items-start text-xs"><input type="checkbox" checked={confirmado} onChange={e=>setConfirmado(e.target.checked)}/>Confirmo que os modelos selecionados foram revisados e são adequados ao contexto deste aluno. O resultado ainda será revisado antes da publicação.</label><button type="button" className={cmAreaPrimary} disabled={busy||disabled||!podeAplicar||!confirmado||!elegiveis.length||elegiveis.length>20||!Number.isInteger(Number(itens))||Number(itens)<1||Number(itens)>30} onClick={()=>run('solicitar',{p_modelos:elegiveis,p_sessoes:Number(sessoes),p_itens:Number(itens),p_confirmacao:true})}>Solicitar geração pela IA</button></>}</div>;
}

function CMModelosPlanejamento({aluno,dominio,editing,titulo,conteudo,podeAplicar,disabled,onAplicar}){
 const [modelos,setModelos]=useState(null),[selected,setSelected]=useState(''),[nome,setNome]=useState(''),[just,setJust]=useState(''),[confirmado,setConfirmado]=useState(false),[busy,setBusy]=useState(false),[err,setErr]=useState(''),[notice,setNotice]=useState('');
 const alive=useRef(false),lock=useRef(false);
 async function run(acao='listar',args={}){if(lock.current)return;lock.current=true;setBusy(true);setErr('');setNotice('');try{const {data,error}=await supabase.rpc('cm_modelos_planejamento',{p_dominio:dominio,p_acao:acao,...args});if(error)throw error;if(!alive.current)return;if(acao==='aplicar'){if(data?.gerado!==true||data.publicado!==false||!Array.isArray(data.resultado?.planos))throw new Error('Resposta de geração inválida.');const plano=data.resultado.planos.find(p=>p.id===data.plano_id&&p.status==='rascunho');if(!plano)throw new Error('Rascunho não localizado.');onAplicar(data.resultado,plano);setNotice('Rascunho completo criado. Revise os parâmetros para este aluno.');}else{if(!Array.isArray(data?.modelos))throw new Error('Resposta inválida.');setModelos(data.modelos);setSelected(v=>data.modelos.some(m=>m.id===v)?v:'');if(acao==='salvar'){setNome('');setJust('');setConfirmado(false);setNotice('Modelo salvo. Ele não foi publicado para nenhum aluno.');}if(acao==='arquivar')setNotice('Modelo arquivado. As fichas já criadas foram preservadas.');}}catch(e){if(alive.current)setErr(e.message||'Não foi possível concluir a operação.');}finally{lock.current=false;if(alive.current)setBusy(false);}}
 useEffect(()=>{alive.current=true;run();return()=>{alive.current=false;};},[aluno,dominio]);
 const completa=editing!==null&&!!cmFichaParse(conteudo)&&cmFichaValida(conteudo,dominio);
 return <div className="space-y-3">
  {err&&<p role="alert" className="text-sm text-red-200">{err}</p>}{notice&&<p role="status" className="text-sm text-[#D8B46B]">{notice}</p>}
  <div hidden={editing!==null} className="space-y-3">
   <div className="flex items-center justify-between gap-2"><h5 className="font-semibold text-sm">Modelos revisados {modelos!==null&&<span className="text-[#D8B46B]">· {modelos.length}</span>}</h5><button type="button" className={cmPreviewBtn} disabled={busy||disabled} onClick={()=>run()}>Atualizar</button></div>
   {modelos===null?<p className="text-xs text-[#A3A8AD]">{busy?'Carregando…':'Modelos indisponíveis. Atualize para consultar.'}</p>:modelos.length===0?<p className="text-sm text-[#A3A8AD]">Nenhum modelo disponível. Crie uma ficha e, se for genérica e revisada, salve-a como modelo para reutilizar.</p>:<div className="space-y-2"><label className="block text-sm">Modelo<select className={cmPreviewBox} value={selected} disabled={busy||disabled} onChange={e=>setSelected(e.target.value)}><option value="">Selecione um modelo</option>{modelos.map(m=><option key={m.id} value={m.id}>{m.nome} · {m.sessoes} {dominio==='treino'?'sessões':'refeições'}</option>)}</select></label><button type="button" className={cmAreaPrimary} disabled={busy||disabled||!selected||!podeAplicar} onClick={()=>{if(window.confirm('Criar um rascunho deste modelo para o aluno? Revise sua adequação individual antes de aprovar.'))run('aplicar',{p_modelo:selected,p_aluno:aluno,p_confirmacao:true});}}>Usar modelo e editar ficha</button><details><summary className="text-xs cursor-pointer text-[#A3A8AD]">Gerenciar modelo selecionado</summary><button type="button" className={cmPreviewBtn} disabled={busy||disabled||!selected} onClick={()=>{if(window.confirm('Arquivar este modelo? As fichas existentes serão preservadas.'))run('arquivar',{p_modelo:selected,p_confirmacao:true});}}>Arquivar modelo</button></details>{!podeAplicar&&<p className="text-xs text-[#A3A8AD]">Uma solicitação ativa e sem rascunho pendente é necessária para usar outro modelo.</p>}</div>}
  </div>
  <details className="rounded-lg border border-[#434A50] p-3 space-y-2"><summary className="cursor-pointer font-semibold text-sm text-[#D8B46B]">Geração com IA por modelos</summary><CMGeracaoFichaIA key={`${aluno}:${dominio}:geracao`} aluno={aluno} dominio={dominio} modelos={modelos} podeAplicar={podeAplicar} disabled={disabled||busy} onAplicar={onAplicar}/></details>
  {editing!==null&&<details className="rounded-lg border border-[#434A50] p-3 space-y-2"><summary className="cursor-pointer font-semibold text-sm text-[#D8B46B]">Salvar esta ficha como modelo reutilizável</summary><p className="text-xs text-[#A3A8AD]">Somente fichas gerais revisadas, sem dados pessoais ou orientações específicas de um aluno.</p><label className="block text-sm">Nome do modelo<input className={cmPreviewBox} maxLength={150} value={nome} placeholder={titulo||'Nome do modelo'} onChange={e=>setNome(e.target.value)}/></label><label className="block text-sm">Justificativa da revisão<textarea className={cmPreviewBox} maxLength={2000} rows={2} value={just} onChange={e=>setJust(e.target.value)}/></label><label className="flex gap-2 items-start text-xs"><input type="checkbox" checked={confirmado} onChange={e=>setConfirmado(e.target.checked)}/>Confirmo que este é um modelo genérico revisado pelo responsável habilitado e não contém dados pessoais ou orientações específicas de um aluno.</label><button type="button" className={cmPreviewBtn} disabled={busy||disabled||!completa||!nome.trim()||just.trim().length<10||!confirmado} onClick={()=>run('salvar',{p_nome:nome.trim(),p_conteudo:conteudo,p_justificativa:just.trim(),p_confirmacao:true})}>Salvar modelo reutilizável</button></details>}
 </div>;
}

// Geração documental sem modelos cadastrados; não publica nem envia dados pessoais à IA.
function CMRagFicha({aluno,dominio,podeGerar,disabled,onAtualizar,onAtivo}){
 const [opcoes,setOpcoes]=useState([]),[ref,setRef]=useState(''),[ciclo,setCiclo]=useState(1),[meta,setMeta]=useState(''),[confMeta,setConfMeta]=useState(false),[tarefa,setTarefa]=useState(null),[busy,setBusy]=useState(false),[err,setErr]=useState('');
 const alive=useRef(false),lock=useRef(false),visto=useRef(null);
 const ativo=['pendente','processando'].includes(tarefa?.status);
 async function run(acao='consultar'){
  if(lock.current)return;lock.current=true;if(acao!=='consultar')setBusy(true);
  try{const {data,error}=await supabase.rpc('cm_rag_ficha',{p_aluno:aluno,p_dominio:dominio,p_acao:acao,...(acao==='solicitar'?{p_referencia:ref,p_ciclo:Number(ciclo),p_meta_kcal:dominio==='dieta'&&meta.trim()?Number(meta):null,p_confirmacao:confMeta}:{})});if(error)throw error;
   if(data?.publicacao_automatica!==false||!Array.isArray(data.opcoes))throw new Error('Resposta inválida do motor RAG.');
   if(alive.current){setOpcoes(data.opcoes);setTarefa(data.tarefa);setErr('');}
  }catch(e){if(alive.current)setErr(e?.message||'Não foi possível consultar a IA.');}finally{lock.current=false;if(alive.current)setBusy(false);}
 }
 useEffect(()=>{alive.current=true;run();const timer=setInterval(()=>run(),5000);return()=>{alive.current=false;clearInterval(timer);};},[aluno,dominio]);
 useEffect(()=>{onAtivo(ativo);},[ativo]);
 useEffect(()=>{if(tarefa?.status==='concluido'&&tarefa?.plano_id&&visto.current!==tarefa.plano_id){visto.current=tarefa.plano_id;onAtualizar();}},[tarefa?.status,tarefa?.plano_id]);
 const escolha=opcoes.find(x=>x.codigo===ref);
 return <div className="rounded-xl border border-[#D8B46B] p-3 space-y-3"><h4 className="font-semibold text-[#D8B46B]">Gerar {dominio==='treino'?'treino':'alimentação'} com IA</h4><p className="text-xs text-[#A3A8AD]">A IA organiza a ficha diretamente com as referências da metodologia. Não precisa cadastrar um modelo. Selecione a referência indicada na avaliação profissional; a ficha é um rascunho, não uma prescrição.</p>
 {err&&<p role="alert" className="text-sm text-red-200">{err}</p>}
 {tarefa&&<p role="status" className="text-sm">{({pendente:'Na fila do n8n',processando:'IA consultando a metodologia e elaborando a ficha…',concluido:'Rascunho gerado. Confira a ficha para revisão.',falhou:'Não foi possível gerar',cancelado:'Geração cancelada'})[tarefa.status]}{tarefa.motivo?' — '+tarefa.motivo:''}</p>}
 {ativo?<button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>run('cancelar')}>Cancelar geração</button>:podeGerar&&<><label className="block text-sm">{dominio==='treino'?'Nível de referência':'Fase de referência'}<select className={cmPreviewBox} value={ref} onChange={e=>{setRef(e.target.value);setCiclo(1);}} disabled={busy||disabled}><option value="">Selecione</option>{opcoes.map(o=><option key={o.codigo} value={o.codigo}>{o.nome}</option>)}</select></label>{dominio==='treino'&&escolha&&<label className="block text-sm">Ciclo<select className={cmPreviewBox} value={ciclo} onChange={e=>setCiclo(Number(e.target.value))}>{(escolha.ciclos||[]).map(c=><option key={c} value={c}>{c}</option>)}</select></label>}{dominio==='dieta'&&<details className="rounded-lg border border-[#434A50] p-2 space-y-2"><summary className="cursor-pointer text-sm">Calcular porções a partir de meta revisada (opcional)</summary><label className="block text-sm">Meta energética diária informada pelo profissional (kcal)<input type="number" min="1" max="10000" step="1" className={cmPreviewBox} value={meta} onChange={e=>{setMeta(e.target.value);setConfMeta(false);}}/></label><label className="flex gap-2 text-xs"><input type="checkbox" checked={confMeta} onChange={e=>setConfMeta(e.target.checked)}/>Confirmo que o profissional responsável definiu esta meta; as porções calculadas ainda precisam ser revisadas.</label></details>}<button type="button" className={cmAreaPrimary} disabled={disabled||busy||!escolha||!escolha.ciclos?.includes(Number(ciclo))||(dominio==='dieta'&&!!meta.trim()&&(!confMeta||!Number.isFinite(Number(meta))||Number(meta)<1||Number(meta)>10000))} onClick={()=>run('solicitar')}>{busy?'Enviando…':dominio==='treino'?'Gerar treino com IA':'Gerar alimentação com IA'}</button><p className="text-xs text-[#A3A8AD]">{dominio==='treino'?'Parâmetros documentais simples são preenchidos; divergências ficam pendentes.':'Alimentos e refeições são organizados pela IA. Com meta revisada, calcula porções preliminares usando o catálogo; sem meta ou referência suficiente, sinaliza pendências.'}</p></>}
 {tarefa?.status==='concluido'&&<button type="button" className={cmPreviewBtn} disabled={disabled} onClick={onAtualizar}>Atualizar ficha gerada</button>}
 </div>;
}

function CMEditorProfissional({aluno,dominio,preparacao}){
 const [ragAtivo,setRagAtivo]=useState(false);
 const [data,setData]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState(''),[editing,setEditing]=useState(null),[titulo,setTitulo]=useState(''),[conteudo,setConteudo]=useState(''),[just,setJust]=useState(''),[confirmado,setConfirmado]=useState(false),[decisao,setDecisao]=useState(null);
 const alive=useRef(false),running=useRef(false);
 async function run(acao='consultar',args={}){if(running.current)return;running.current=true;setBusy(true);setError('');setNotice('');try{const {data:d,error:e}=await supabase.rpc('cm_profissional_planejamento',{p_aluno:aluno,p_dominio:dominio,p_acao:acao,...args});if(e)throw e;if(typeof d?.autorizado!=='boolean'||!Array.isArray(d.planos))throw new Error('Resposta inválida');if(alive.current){setData(d);if(acao!=='consultar'){setNotice({salvar:'Rascunho salvo.',aprovar:'Revisão registrada.',publicar:'Planejamento publicado.',retirar:'Planejamento retirado.'}[acao]);setEditing(null);setTitulo('');setConteudo('');setJust('');setConfirmado(false);setDecisao(null);}}}catch(e){if(alive.current){setError(e?.message||'Não foi possível concluir a operação.');if(acao==='consultar')setData(null);}}finally{running.current=false;if(alive.current)setBusy(false);}}
 useEffect(()=>{alive.current=true;run();return()=>{alive.current=false;};},[aluno,dominio]);
 function editar(p){setDecisao(null);setEditing(p?.id||'novo');setTitulo(p?.titulo||'');setConteudo(p?.conteudo||cmFichaSerializar(cmFichaNova(dominio)));setJust('');setConfirmado(false);}
 function copiarPublicado(p){setDecisao(null);setEditing("novo");setTitulo(p.titulo);setConteudo(p.conteudo);setJust("");setConfirmado(false);}
 const pendente=data?.planos.find(p=>['rascunho','aprovado'].includes(p.status));
 const podeDecidir=confirmado&&just.trim().length>=10&&!busy&&editing===null;
 function decidir(acao,p){if(!podeDecidir||decisao?.id!==p.id||decisao?.acao!==acao)return;if(acao==='publicar'&&!window.confirm('Publicar este planejamento para o aluno?'))return;if(acao==='retirar'&&!window.confirm('Retirar este planejamento?'))return;run(acao,{p_id:p.id,p_justificativa:just.trim(),p_confirmacao:true});}
 const publicado=data?.planos.find(p=>p.status==='publicado');
 const principal=pendente||publicado;
 const historico=data?.planos.filter(p=>p.id!==principal?.id)||[];
 function iniciarDecisao(acao,p){setJust('');setConfirmado(false);setDecisao({acao,id:p.id});}
 function card(p,ativo=false){return <article key={p.id} className="rounded-lg border border-[#434A50] p-3 space-y-2"><p className="text-xs text-[#D8B46B]">{cmProfessionalStates[p.status]||p.status}</p><h5 className="font-semibold break-words">{p.titulo}</h5><details open={ativo||undefined}><summary className="text-sm cursor-pointer">Ver ficha completa</summary><CMFichaLeitura conteudo={p.conteudo}/></details>{p.revisao&&<p className="text-xs break-words">Revisão: {p.revisao}</p>}{p.autor_id===data.autor_atual&&editing===null&&<><div className="flex flex-wrap gap-2">{data.solicitacao_ativa&&['rascunho','aprovado'].includes(p.status)&&<button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>editar(p)}>Editar ficha</button>}{data.solicitacao_ativa&&p.status==='rascunho'&&<button type="button" className={cmAreaPrimary} disabled={busy} onClick={()=>iniciarDecisao('aprovar',p)}>Revisar e aprovar</button>}{data.solicitacao_ativa&&p.status==='aprovado'&&<button type="button" className={cmAreaPrimary} disabled={busy} onClick={()=>iniciarDecisao('publicar',p)}>Publicar para o aluno</button>}{p.status!=='retirado'&&<button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>iniciarDecisao('retirar',p)}>Retirar ficha</button>}</div>{decisao?.id===p.id&&<div className="space-y-2 rounded-lg border border-[#D8B46B] p-3"><h5 className="text-sm font-semibold">{({aprovar:'Aprovar a revisão',publicar:'Confirmar publicação',retirar:'Confirmar retirada'})[decisao.acao]}</h5><label className="block text-sm">Justificativa<textarea className={cmPreviewBox} rows={3} maxLength={2000} value={just} onChange={e=>setJust(e.target.value)}/></label><label className="flex gap-2 items-start text-xs"><input type="checkbox" checked={confirmado} onChange={e=>setConfirmado(e.target.checked)}/>Confirmo a revisão pelo profissional habilitado responsável e autorizo esta decisão.</label><button type="button" className={cmAreaPrimary} disabled={!podeDecidir} onClick={()=>decidir(decisao.acao,p)}>Confirmar {({aprovar:'aprovação',publicar:'publicação',retirar:'retirada'})[decisao.acao]}</button><button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>{setDecisao(null);setJust('');setConfirmado(false);}}>Cancelar</button></div>}</>}</article>}
 return <section className="space-y-3 border-t border-[#434A50] pt-3">
  <div className="flex items-center justify-between gap-2"><h4 className="font-semibold">{editing!==null?'Editar planejamento':'Planejamento'}</h4><button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>run()}>Atualizar</button></div>
  {error&&<p role="alert" className="text-sm text-red-200">{error}</p>}{notice&&<p role="status" className="text-sm text-[#D8B46B]">{notice}</p>}
  {!data?busy?<p className="text-sm">Carregando…</p>:null:!data.autorizado?<p className="text-xs text-[#A3A8AD]">Acesso restrito à conta administrativa autorizada e aos alunos ativos.</p>:<>
   <div className="grid grid-cols-3 gap-1 text-xs"><div className={`rounded-lg border p-2 text-center ${!principal||editing!==null?'border-[#D8B46B] text-[#D8B46B]':'border-[#434A50]'}`}>1. Gerar com IA</div><div className={`rounded-lg border p-2 text-center ${pendente?.status==='rascunho'&&editing===null?'border-[#D8B46B] text-[#D8B46B]':'border-[#434A50]'}`}>2. Revisar</div><div className={`rounded-lg border p-2 text-center ${editing===null&&(pendente?.status==='aprovado'||!pendente&&publicado)?'border-[#D8B46B] text-[#D8B46B]':'border-[#434A50]'}`}>3. Publicar</div></div>
   {!data.solicitacao_ativa&&<p className="text-sm text-[#A3A8AD]">Sem solicitação ativa. Consulte o histórico e as ferramentas disponíveis abaixo.</p>}
   {editing!==null?<form className="space-y-3" onSubmit={e=>{e.preventDefault();if(!cmFichaValida(conteudo,dominio))return;run('salvar',{p_id:editing==='novo'?null:editing,p_titulo:titulo.trim(),p_conteudo:conteudo.trim()});}}><label className="block text-sm">Título<input className={cmPreviewBox} required maxLength={150} value={titulo} onChange={e=>setTitulo(e.target.value)}/></label><CMFichaEditor key={editing} dominio={dominio} aluno={aluno} conteudo={conteudo} setConteudo={setConteudo}/><button className={cmAreaPrimary} disabled={busy||!titulo.trim()||!cmFichaValida(conteudo,dominio)}>Salvar rascunho</button><button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>{if(window.confirm('Cancelar edição? As alterações não salvas serão descartadas.'))setEditing(null);}}>Cancelar edição</button></form>:<>
    {principal&&card(principal,!!pendente)}
    {data.solicitacao_ativa&&<CMRagFicha key={`${aluno}:${dominio}:rag`} aluno={aluno} dominio={dominio} podeGerar={!pendente} disabled={busy} onAtualizar={()=>run()} onAtivo={setRagAtivo}/>}
    {!pendente&&data.solicitacao_ativa&&<details className="rounded-lg border border-[#434A50] p-3 space-y-2"><summary className="cursor-pointer text-sm text-[#A3A8AD]">Elaboração manual (opcional)</summary><button type="button" className={cmPreviewBtn} disabled={busy||ragAtivo} onClick={()=>editar(null)}>{publicado?'Elaborar nova ficha manual':'Elaborar manualmente'}</button>{publicado&&<button type="button" className={cmPreviewBtn} disabled={busy||ragAtivo} onClick={()=>copiarPublicado(publicado)}>Criar nova versão da ficha publicada</button>}</details>}
   </>}
   <details className="rounded-lg border border-[#434A50] p-3 space-y-2"><summary className="cursor-pointer text-sm text-[#D8B46B]">Modelos reutilizáveis (opcional)</summary><CMModelosPlanejamento key={`${aluno}:${dominio}:modelos`} aluno={aluno} dominio={dominio} editing={editing} titulo={titulo} conteudo={conteudo} disabled={busy||ragAtivo} podeAplicar={data.solicitacao_ativa&&!pendente&&editing===null&&!ragAtivo} onAplicar={(resultado,plano)=>{setData(resultado);editar(plano);setNotice('Rascunho criado a partir de modelo. Revise antes de publicar.');}}/></details>
   {preparacao&&<details className="rounded-lg border border-[#434A50] p-3 space-y-3"><summary className="cursor-pointer font-semibold text-sm text-[#D8B46B]">Preparar referências da metodologia com IA</summary>{preparacao}</details>}
   <details className="rounded-lg border border-[#434A50] p-3 space-y-2"><summary className="cursor-pointer font-semibold text-sm text-[#D8B46B]">Dados cadastrados e avaliação</summary><p className="text-xs text-[#A3A8AD]">Conta responsável: {data.responsavel||'Administração CEM'}. A publicação exige revisão profissional.</p><div className="space-y-2 text-sm"><h5 className="font-semibold">Anamnese</h5>{data.contexto?.anamnese?Object.entries(data.contexto.anamnese).map(([k,v])=><div key={k} className="break-words"><span className="text-[#A3A8AD]">{k.replaceAll('_',' ')}: </span>{typeof v==='object'?JSON.stringify(v):String(v)}</div>):<p>Não preenchida.</p>}<h5 className="font-semibold">Avaliações</h5>{data.contexto?.avaliacoes?.map(a=><div key={a.data_avaliacao} className="text-xs">{a.data_avaliacao} · {a.peso_kg} kg · {a.altura_cm} cm · IMC {a.imc}</div>)}</div></details>
   <details className="rounded-lg border border-[#434A50] p-3 space-y-2"><summary className="cursor-pointer font-semibold text-sm text-[#D8B46B]">Substituições de {dominio==='treino'?'exercícios':'alimentos'}</summary><CMSubstituicoes key={`${aluno}:${dominio}`} aluno={aluno} dominio={dominio} planos={data.planos}/></details>
   {historico.length>0&&<details className="rounded-lg border border-[#434A50] p-3 space-y-2"><summary className="cursor-pointer font-semibold text-sm text-[#D8B46B]">Histórico de fichas ({historico.length})</summary>{historico.map(p=>card(p))}</details>}
  </>}
 </section>;
}

function CMCatalogoComercial(){
 const [data,setData]=useState(null),[period,setPeriod]=useState('mensal'),[busy,setBusy]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState('');
 const lock=useRef(false),alive=useRef(false);
 const money=c=>(Number(c)/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
 async function run(acao='consultar',oferta=null){
  if(lock.current)return;lock.current=true;setBusy(true);setError('');setNotice('');
  try{const {data:d,error:e}=await supabase.rpc('cm_catalogo_comercial',{p_acao:acao,p_oferta:oferta});if(e)throw e;if(!Array.isArray(d?.ofertas)||d.checkout_disponivel!==false)throw new Error('Catálogo indisponível');
   if(alive.current){setData(d);if(acao==='escolher')setNotice('Preferência salva. Nenhuma cobrança foi realizada.');if(acao==='limpar')setNotice('Preferência removida.');}
  }catch(e){if(alive.current)setError(e.message||'Não foi possível consultar os planos.');}finally{lock.current=false;if(alive.current)setBusy(false);}
 }
 useEffect(()=>{alive.current=true;run();return()=>{alive.current=false;};},[]);
 const chosen=data?.ofertas.find(o=>o.codigo===data.escolha?.oferta_codigo);
 const plans=data?.ofertas.filter(o=>o.periodo===period)||[];
 return <section className="space-y-4"><div><h2 className="text-2xl font-bold">Escolha seu plano</h2><p className="text-sm text-[#A3A8AD] mt-1">Treinamento, alimentação e acompanhamento.</p></div>
 {data?.assinatura&&<section className={cmAreaCard}><h3 className="font-semibold">Assinatura cadastrada</h3><p className="text-sm">{data.ofertas.find(o=>o.plano_codigo===data.assinatura.plano_codigo)?.nome||data.assinatura.plano_codigo} · {data.assinatura.status}</p></section>}
 {chosen&&<section className={cmAreaCard}><h3 className="font-semibold">Sua escolha</h3><p className="text-[#D8B46B]">{chosen.nome} · {chosen.periodo} · {chosen.modalidade==='pix'?'Pix':'Preço mensal'}</p><p className="text-sm">Valor total: {money(data.escolha.valor_total_centavos)}. Sem cobrança efetuada.</p><button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>run('limpar')}>Remover escolha</button></section>}
 <div className="grid grid-cols-3 gap-1" aria-label="Periodicidade">{[['mensal','Mensal'],['trimestral','Trimestral'],['anual','Anual']].map(([k,l])=><button type="button" key={k} aria-pressed={period===k} onClick={()=>setPeriod(k)} className={`rounded-lg p-2 text-sm font-semibold border border-[#434A50] ${period===k?'bg-[#D8B46B] text-[#14171A]':'bg-[#1B1E22]'}`}>{l}</button>)}</div>
 {error&&<p role="alert" className="text-sm text-red-200">{error}</p>}{notice&&<p role="status" className="text-sm text-emerald-200">{notice}</p>}{busy&&!data&&<p className="text-sm">Carregando planos...</p>}
 {[...new Set(plans.map(o=>o.plano_codigo))].map(code=>{const opts=plans.filter(o=>o.plano_codigo===code).sort((a,b)=>Number(a.modalidade==='pix')-Number(b.modalidade==='pix'));const p=opts[0];return <article key={code} className={`${cmAreaCard} ${code==='completo'?'border-[#D8B46B]':''}`}>
 {code==='completo'&&<p className="text-xs font-bold text-[#D8B46B]">PLANO PRINCIPAL</p>}<h3 className="font-bold text-lg">{p.nome}</h3><p className="text-sm text-[#A3A8AD]">{p.descricao}</p>
 {opts.map(o=><div key={o.codigo} className="border-t border-[#434A50] pt-3 space-y-2"><p className="text-xs text-[#A3A8AD]">{o.modalidade==='pix'?'Pix à vista':'Preço por mês'}</p><p className="text-xl font-bold text-[#D8B46B]">{money(o.valor_mensal_centavos??o.valor_total_centavos)}{o.modalidade!=='pix'?'/mês':''}</p>{o.meses>1&&<p className="text-xs text-[#A3A8AD]">Total do período: {money(o.valor_total_centavos)}</p>}<button type="button" className={cmAreaPrimary} disabled={busy||chosen?.codigo===o.codigo} onClick={()=>run('escolher',o.codigo)}>{chosen?.codigo===o.codigo?'Escolha registrada':'Selecionar opção'}</button></div>)}</article>;})}
 <p className="text-sm text-[#A3A8AD]">A seleção registra sua preferência; não é contratação. Pagamento online ainda não habilitado. Os recursos clínicos e o suporte externo dependem de disponibilidade e revisão profissional.</p><button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>run()}>Atualizar planos</button>
 </section>;
}

// Classificação registrada por decisão responsável; não é um motor de prescrição.
const cmJornadaStatus={pendente:'Aguardando análise',decidida:'Classificação registrada',devolvida:'Revisão devolvida',substituida:'Substituída por nova solicitação',cancelada:'Cancelada'};
const cmJornadaData=x=>x?new Date(x).toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'}):'—';
function CMJornadaAluno({aluno=null,compact=false,onQuestionario,onAvaliacao}){
 const admin=aluno!==null;
 const [data,setData]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState(''),[nivel,setNivel]=useState(''),[just,setJust]=useState(''),[confirmado,setConfirmado]=useState(false);
 const seq=useRef(0);
 async function run(acao='consultar',extra={}){
  const ticket=++seq.current;
  setBusy(true);setError('');setNotice('');
  try{
   const {data:d,error:e}=await supabase.rpc('cm_jornada_aluno',{p_acao:acao,...(admin?{p_aluno:aluno}:{}),...extra});
   if(e)throw e;
   if(!d||!Array.isArray(d.niveis)||!Array.isArray(d.historico)||typeof d.completo!=='boolean'||d.progressao_automatica!==false)throw new Error('Resposta inesperada do servidor.');
   if(ticket!==seq.current)return;
   setData(d);
   if(acao!=='consultar'){setNivel('');setJust('');setConfirmado(false);setNotice(({solicitar:'Solicitação registrada.',cancelar:'Solicitação cancelada.',decidir:'Classificação registrada para o aluno.',devolver:'Revisão devolvida.'})[acao]||'Dados atualizados.');}
  }catch(e){if(ticket===seq.current){setError(e?.code==='42501'?'Acesso não autorizado.':e?.message||'Não foi possível atualizar a jornada.');if(acao==='consultar')setData(null);}}
  finally{if(ticket===seq.current)setBusy(false);}
 }
 useEffect(()=>{setData(null);setNivel('');setJust('');setConfirmado(false);run();return()=>{seq.current++;};},[aluno]);
 const current=data?.nivel_atual,pending=data?.pendente;
 const allowed=Boolean(admin&&pending&&!busy&&confirmado&&just.trim().length>=10);
 return <section className={cmAreaCard} aria-label={admin?'Classificação do aluno':'Sua jornada'}>
  <div className="flex justify-between items-center gap-2"><h3 className="font-semibold">{admin?'Classificação e progressão':'Sua jornada'}</h3><button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>run()}>Atualizar</button></div>
  {error&&<p role="alert" className="text-sm text-red-200">{error}</p>}{notice&&<p role="status" className="text-sm text-[#D8B46B]">{notice}</p>}
  {!data?<p className="text-sm text-[#A3A8AD]">{busy?'Carregando…':'Não foi possível consultar a jornada.'}</p>:<>
   <p className="text-xs text-[#A3A8AD]">Nível registrado</p><p className="text-xl font-semibold text-[#D8B46B]">{current?.nome||'Aguardando classificação'}</p>
   {current&&<p className="text-xs text-[#A3A8AD]">Revisado em {cmJornadaData(current.registrado_em)}{current.dados_alterados?' · Dados alterados desde a revisão.':''}</p>}
   <div className="flex flex-wrap gap-2 text-xs"><span className="border border-[#434A50] rounded-lg px-2 py-1">Anamnese: {data.anamnese_salva?'concluída':'pendente'}</span><span className="border border-[#434A50] rounded-lg px-2 py-1">Avaliações: {data.avaliacoes}</span></div>
   {pending&&<p className="text-sm text-[#D8B46B]">{pending.dados_alterados?'Dados alterados. É necessária uma nova solicitação.':'Solicitação em análise desde '+cmJornadaData(pending.solicitado_em)+'.'}</p>}
   {!admin&&<>
    {!data.anamnese_salva&&onQuestionario&&<button type="button" className={cmPreviewBtn} onClick={onQuestionario}>Preencher anamnese</button>}
    {data.anamnese_salva&&data.avaliacoes===0&&onAvaliacao&&<button type="button" className={cmPreviewBtn} onClick={onAvaliacao}>Registrar avaliação</button>}
    {data.completo&&(!pending||pending.dados_alterados)&&<button type="button" className={cmAreaPrimary} disabled={busy} onClick={()=>run('solicitar')}>{current?'Solicitar reavaliação':'Solicitar classificação'}</button>}
    {pending&&<button type="button" className={cmPreviewBtn} disabled={busy} onClick={()=>{if(window.confirm('Cancelar a solicitação de classificação?'))run('cancelar',{p_revisao:pending.id});}}>Cancelar solicitação</button>}
   </>}
   {admin&&<>
    {data.resumo_treino&&<p className="text-xs text-[#A3A8AD]">{data.resumo_treino.dias_treino} dias com treino · {data.resumo_treino.exercicios_registrados} exercícios registrados.</p>}
    <details className="text-sm"><summary className="cursor-pointer text-[#D8B46B]">Consultar dados para revisão</summary><div className="space-y-2 pt-2"><h5 className="font-semibold">Anamnese</h5>{data.contexto?.anamnese?Object.entries(data.contexto.anamnese).map(([k,v])=><div key={k} className="break-words"><span className="text-[#A3A8AD]">{k.replaceAll('_',' ')}: </span>{v==null?'—':typeof v==='object'?JSON.stringify(v):String(v)}</div>):<p>Não preenchida.</p>}<h5 className="font-semibold">Avaliações</h5>{data.contexto?.avaliacoes?.map(a=><div key={a.data_avaliacao} className="text-xs">{a.data_avaliacao} · {a.peso_kg} kg · {a.altura_cm} cm</div>)}</div></details>
    {pending&&<div className="space-y-2 border-t border-[#434A50] pt-3">
     <p className="text-xs text-[#A3A8AD]">Registre a decisão do profissional responsável. Não atribua nível apenas por peso, IMC ou frequência.</p>
     <label className="block text-sm">Nível decidido<select className={cmPreviewBox} value={nivel} onChange={e=>setNivel(e.target.value)} disabled={busy||pending.dados_alterados||!data.completo}><option value="">Selecione</option>{data.niveis.map(n=><option key={n.codigo} value={n.codigo}>{n.nome}</option>)}</select></label>
     <label className="block text-sm">Justificativa da revisão<textarea className={cmPreviewBox} rows={3} maxLength={2000} value={just} onChange={e=>setJust(e.target.value)} disabled={busy}/></label>
     <label className="flex gap-2 items-start text-xs"><input type="checkbox" checked={confirmado} onChange={e=>setConfirmado(e.target.checked)} disabled={busy}/>Confirmo que a decisão foi revisada pelo profissional habilitado responsável.</label>
     <div className="flex flex-wrap gap-2"><button type="button" className={cmAreaPrimary} disabled={!allowed||!nivel||pending.dados_alterados||!data.completo} onClick={()=>run('decidir',{p_revisao:pending.id,p_nivel:nivel,p_justificativa:just.trim(),p_confirmacao:true})}>Registrar classificação</button><button type="button" className={cmPreviewBtn} disabled={!allowed} onClick={()=>run('devolver',{p_revisao:pending.id,p_justificativa:just.trim(),p_confirmacao:true})}>Devolver para revisão</button></div>
    </div>}
   </>}
   {!compact&&<><h4 className="text-sm font-semibold">Níveis de treinamento</h4><div className="grid grid-cols-2 gap-2">{data.niveis.map(n=><div key={n.codigo} className={'border rounded-lg p-2 text-xs '+(current?.codigo===n.codigo?'border-[#D8B46B] text-[#D8B46B]':'border-[#434A50] text-[#A3A8AD]')}>{n.nome}{current?.codigo===n.codigo?' · atual':''}</div>)}</div></>}
   <details className="text-sm"><summary className="cursor-pointer text-[#D8B46B]">Histórico de classificação</summary><div className="space-y-2 pt-2">{!data.historico.length&&<p className="text-xs text-[#A3A8AD]">Nenhuma solicitação registrada.</p>}{data.historico.map(h=><div key={h.id} className="border-b border-[#30353A] pb-2 text-xs"><p>{cmJornadaStatus[h.status]||h.status}{h.nivel_nome?' · '+h.nivel_nome:''}</p><p className="text-[#A3A8AD]">{cmJornadaData(h.encerrado_em||h.solicitado_em)}</p>{admin&&h.justificativa&&<p className="break-words">{h.justificativa}</p>}</div>)}</div></details>
  </>}
 </section>;
}

// Avisos derivados de eventos reais. Sem push e sem envio de dados a terceiros.
function CMNotificacoes({onNavigate}) {
 const [open,setOpen]=useState(false),[data,setData]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const live=useRef(false),lock=useRef(false);
 async function run(ids=null,silent=false){
  if(lock.current)return false;lock.current=true;if(!silent){setBusy(true);setError('');}
  try{const args=ids?{p_acao:'marcar',p_eventos:ids}:{p_acao:'consultar'};const {data:d,error:e}=await supabase.rpc('cm_aluno_notificacoes',args);if(e)throw e;if(!Array.isArray(d?.notificacoes)||!Array.isArray(d?.lembretes)||!Number.isInteger(d?.nao_lidas))throw new Error('Resposta inválida');if(live.current){setData(d);setError('');}return true;}catch(e){if(live.current&&!silent)setError('Não foi possível atualizar os avisos.');return false;}finally{lock.current=false;if(live.current)setBusy(false);}
 }
 useEffect(()=>{live.current=true;run();const refresh=()=>{if(document.visibilityState==='visible')run(null,true);};const timer=setInterval(refresh,30000);document.addEventListener('visibilitychange',refresh);return()=>{live.current=false;clearInterval(timer);document.removeEventListener('visibilitychange',refresh);};},[]);
 useEffect(()=>{if(!open)return;const close=e=>{if(e.key==='Escape')setOpen(false);};document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close);},[open]);
 const unread=data?.nao_lidas||0;
 const navigate=n=>{if(!['treino','dieta'].includes(n.destino))return;if(n.evento&&!n.lida)run([n.evento]);setOpen(false);onNavigate(n.destino);};
 return <><button type="button" className="relative w-10 h-10 grid place-items-center rounded-full border border-[#434A50] text-[#D8B46B] shrink-0" aria-label={`Notificações${unread?`: ${unread} não lidas`:''}`} aria-expanded={open} aria-controls="cm-notificacoes" onClick={()=>{if(!open)run();setOpen(v=>!v);}}><Bell size={20}/>{unread>0&&<span className="absolute -top-1 -right-1 rounded-full bg-[#D8B46B] text-[#111316] min-w-5 h-5 px-1 text-[10px] font-bold grid place-items-center">{unread>99?'99+':unread}</span>}</button>{open&&<><button type="button" aria-label="Fechar notificações" className="fixed inset-0 z-40 bg-black/40" onClick={()=>setOpen(false)}/><section id="cm-notificacoes" aria-label="Notificações" className="absolute z-50 top-full right-2 left-2 sm:left-auto sm:w-[420px] max-h-[70dvh] overflow-y-auto rounded-xl border border-[#434A50] bg-[#1B1E22] p-4 shadow-xl space-y-3"><div className="flex items-center justify-between gap-2"><h2 className="font-bold text-lg">Notificações</h2><button type="button" className="text-sm text-[#D8B46B]" onClick={()=>setOpen(false)}>Fechar</button></div><div className="flex flex-wrap gap-3 text-xs"><button type="button" disabled={busy} onClick={()=>run()} className="text-[#D8B46B] underline disabled:opacity-50">Atualizar</button><button type="button" disabled={busy||!unread} onClick={()=>run(data.notificacoes.filter(n=>!n.lida).map(n=>n.evento))} className="text-[#D8B46B] underline disabled:opacity-50">Marcar todas como lidas</button></div>{error&&<p role="alert" className="text-red-200 text-sm">{error}</p>}{!data&&busy&&<p className="text-sm">Carregando avisos…</p>}{data?.notificacoes.length===0&&<p className="text-sm text-[#A3A8AD]">Nenhuma notificação recente.</p>}{data?.notificacoes.map(n=><button key={n.evento} type="button" onClick={()=>navigate(n)} className={`block w-full text-left rounded-lg border p-3 ${n.lida?'border-[#30353A]':'border-[#B99B60] bg-[#B99B60]/10'}`}><span className="flex items-center gap-2 font-semibold text-sm">{!n.lida&&<span className="w-2 h-2 rounded-full bg-[#D8B46B]"/>}{n.titulo}</span><span className="block text-sm text-[#A3A8AD] mt-1">{n.mensagem}</span><span className="block text-xs text-[#A3A8AD] mt-2">{new Date(n.data).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})}</span></button>)}{!!data?.lembretes.length&&<div className="border-t border-[#434A50] pt-3 space-y-2"><h3 className="text-sm font-semibold">Lembretes de hoje</h3>{data.lembretes.map(n=><button key={n.destino} type="button" className="w-full text-left border border-[#30353A] p-3 rounded-lg" onClick={()=>navigate(n)}><span className="font-semibold text-sm">{n.titulo}</span><span className="block text-xs text-[#A3A8AD] mt-1">{n.mensagem}</span></button>)}</div>}<p className="text-xs text-[#A3A8AD]">Avisos dos últimos 90 dias, até 100 registros.</p></section></>}</>;
}
