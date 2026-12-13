# 🌐 Mapas Mentais AWS - Gé Tavares

## **Sobre o Site**

Este site apresenta uma coleção interativa de Mapas Mentais de AWS, desenvolvidos por Gé Tavares, criados para facilitar o aprendizado, a memorização e a navegação entre os diversos serviços da Amazon Web Services.

### 🚀 Como usar em 5 segundos
> **É muito simples:**
> 1. **Digite** o que procura na barra de busca (ex: "Banco", "Lambda", "Segurança").
> 2. **O mapa filtra** automaticamente, mostrando apenas o que importa.
> 3. **Clique no link** e vá direto para a documentação oficial ou serviço!

---

A plataforma oferece mapas mentais interativos e navegáveis, com **busca inteligente**, especialmente úteis para quem está se preparando para certificações AWS como:

- **AWS Certified Cloud Practitioner (CLF-C02)**
- **AWS Certified AI Practitioner (AIF-C01)**
- **AWS Certified Solutions Architect – Associate (SAA-C03)**
- **AWS Certified Developer – Associate (DVA-C02)**
- **AWS Certified SysOps Administrator – Associate (SOA-C02)**
- **AWS Certified Data Engineer – Associate (DEA-C01)**
- **AWS Certified Machine Learning Engineer - Associate (MLA-C01)**
- **AWS Certified Solutions Architect – Professional (SAP-C02)**
- **AWS Certified DevOps Engineer – Professional (DOP-C02)**
- **AWS Certified Security – Specialty (SCS-C02)**
- **AWS Certified Advanced Networking – Specialty (ANS-C01)**
- **AWS Certified Machine Learning – Specialty (MLS-C01)**

*E outras certificações AWS disponíveis.*

Organizados por categorias, os mapas oferecem uma visualização clara e interativa dos serviços AWS e suas interações, simplificando conceitos complexos e tornando o estudo mais dinâmico e eficaz.

## **Novidades (Versão 41 - Dezembro 2026: AWS re:Invent 2026)**
- **IA agêntica:** Amazon Ergo (modelo de pesos abertos), Claude Managed Agents for Amazon Bedrock (preview), Amazon Bedrock Gateway e Smart Routing (gated preview), AWS AI Factories e AWS Greenlight (preview).
- **Segurança e identidade:** AWS IAM for Agents e IAM Credential Broker (preview), AWS Assurance e novos módulos do AWS Continuum.
- **Operações e observabilidade:** AWS Ops Agent (antigo AWS DevOps Agent), CloudWatch Observations, Omni e Profiles.
- **Infraestrutura:** Graviton5 (I9g, X9g), Nitro v7, EC2 P7-VeraRubin/P7-Rubin; Trainium3SR e Trainium4 (previsto para 2S/2027).
- **Dados:** AWS Context (GA), Athena com DuckDB (preview), EBS Adaptive e Multi-AZ Volumes, Aurora PostgreSQL Branching (preview) e Aurora Data Groups.
- **Desenvolvimento:** AWS Amplify reintroduzido; SageMaker AI Optimizer.
- **Observação:** status (GA ou preview) conforme as páginas oficiais "What's New" e a cobertura do evento; vários itens ainda estão em preview.

## **Novidades (Versão 40 - Novembro 2026)**
- **Novos serviços:** AWS Lambda Durable Functions (fluxos de várias etapas com checkpoint e replay) e AWS Lambda Managed Instances (funções Lambda rodando em instâncias EC2), ambos lançados no re:Invent 2025.
- **Ciclo de vida dos serviços:** Amazon QLDB, AWS Panorama, AWS RoboMaker e AWS Elastic Transcoder agora aparecem como "descontinuado"; AWS Migration Hub e Application Discovery Service aparecem em "modo de manutenção" (fechados para novos clientes desde 07/11/2025; a AWS indica o AWS Transform).

## **Novidades (Novembro 2026)**
- **Novos serviços:** AWS Lambda Web Functions, AWS Well-Architected Agent (preview), Amazon ECS Gateway, Amazon S3 Tables (Apache Iceberg), Amazon Quick e **AWS Emulator** (emulador local das APIs da AWS, gratuito e sem conta AWS; lançado em 11/11/2026, em Ferramentas do Desenvolvedor).
- **Renomeações:** AWS Security Agent agora é **AWS Continuum**; AWS Application Composer agora é **AWS Infrastructure Composer** (console isolado fecha em 07/12/2026).
- **Ciclo de vida dos serviços:** serviços descontinuados, encerrados ou em modo de manutenção agora aparecem sinalizados no nome (ex.: FinSpace, Proton, Pinpoint, WorkMail, App Runner, Kendra), para você não estudar o que não existe mais.
- **Links corrigidos:** 8 URLs quebradas foram trocadas pela documentação oficial atual (Data Firehose, Aurora Limitless, Batch on EKS, Bedrock Evaluations, CloudTrail Lake, EKS on Outposts e outros).
- **Busca sem acento:** digitar "seguranca" ou "computacao" agora encontra "Segurança" e "Computação".
- **Contador de resultados:** a busca mostra quantos serviços foram encontrados (ex.: "9 serviços encontrados").
- **Infraestrutura global atualizada:** 124 Zonas de Disponibilidade em 39 Regiões (dados da página oficial da AWS em novembro/2026).

## **Novidades (Agosto 2026)**
- **Nova Categoria "Inteligência Artificial Generativa":** separada de Machine Learning, reunindo Amazon Bedrock (Agents, AgentCore, Guardrails, Knowledge Bases), Amazon Nova, a família Amazon Q, Amazon Kiro, AWS Transform e PartyRock.
- **Revisão Técnica de Links:** todas as URLs de serviços foram checadas contra a documentação oficial da AWS; dezenas de links desatualizados ou quebrados foram corrigidos.
- **Página Otimizada:** melhorias de acessibilidade (leitores de tela) e de compartilhamento (preview ao enviar o link).
- **Busca Aprimorada:** Encontre serviços rapidamente pelo nome ou categoria.

## **Novidades (Fevereiro 2026)**
- **Revisão Completa de Serviços:** Inclusão de novos serviços como AWS Deadline Cloud, Amazon Q Developer, AWS Supply Chain, AWS Security Agent e AWS Cloud WAN.
- **Novas Categorias:** "Integração de Aplicativos" (EventBridge, SQS, SNS, AppFlow) e "Low-Code/No-Code".
- **Infraestrutura Atualizada:** Dados recentes sobre Regiões e Zonas de Disponibilidade.

## **Como rodar os testes**
Os testes (Playwright) cobrem a busca, o contador, o filtro "invent" e o tutorial "Como usar".

```
npm install
npx playwright install   # baixa os navegadores (uma vez)
npm test
```

Para usar o Microsoft Edge já instalado, sem baixar navegadores: `PW_CHANNEL=msedge npx playwright test --project="Desktop Chrome" --project="Celular"` (no PowerShell: `$env:PW_CHANNEL="msedge"` antes do comando).

## **Benefícios da Plataforma**
- **Visualização interativa** dos serviços AWS organizados por categorias.
- **Acelera o aprendizado** com mapas mentais navegáveis.
- **Facilita a memorização** através de estruturas visuais.
- **Acesso rápido** à documentação oficial da AWS.
- **Interface intuitiva** para estudantes e profissionais.
- **Atualização constante** com novos serviços e recursos AWS.

## **🎓 AULINHAS GÉ TAVARES AWS**

Conteúdo educacional gratuito sobre AWS com explicações práticas e didáticas para certificações e uso profissional.

- [📺 Canal Completo no YouTube de Gé Tavares](https://www.youtube.com/watch?v=8JI9wQ8sUdQ&list=PL9yDcJX2aaTVHsMXLsWSmsdeYrIx9RC9z&si=q8M0eaxVR9GZBQ43)

---

**Versão:** 41 (Revisão 13/12/2026)

**Autor:** Gé Tavares, engenheiro de software Itaú.

**Hospedagem:** GitHub Pages
