# Como ajustei os logs com um agente de IA e Ansible

Published: 2026-05-20
Author: Gilmar Pupo
Author page: https://www.gpupo.com/autores/gilmar-pupo/
Editorial: tecnologia
Content type: article
Canonical: https://www.gpupo.com/posts/observabilidade-com-agente-e-ansible/
Tags: Observabilidade, IA, Ansible, Grafana, Operações

---

A cada ajuste nos logs, eu precisava alterar a configuração, publicar a mudança, entrar na máquina e conferir a saída. Encontrei um jeito mais rápido. Dei ao agente de IA acesso ao projeto e ao Ansible. Enquanto ele ajustava os logs, eu acompanhava a saída por SSH.

<figure class="editorial-photo">
  <img src="/assets/images/observabilidade-com-agente-e-ansible/control-room.webp" alt="Operadores acompanham instrumentos em um painel curvo em preto e branco." width="1280" height="789" loading="lazy" decoding="async">
  <figcaption>Sala de controle da central de Lucens em 1968. Josef Schmid / <a href="https://commons.wikimedia.org/wiki/File:Control_room_-_Lucens_reactor_-_1968_-_L17-0251-0105.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Cópia em WebP, sem recorte.</figcaption>
</figure>

O agente podia mexer na configuração do Alloy, nos painéis do Grafana e nos aplicativos. Assim eu conseguia testar mais cedo se a mudança produzia o sinal que esperava.

## O ciclo de feedback

Eu organizaria o trabalho assim:

1. descrever o sintoma e o sinal que preciso observar;
2. pedir ao agente uma mudança pequena;
3. executar o playbook em um alvo controlado;
4. acompanhar logs e métricas via SSH;
5. comparar o resultado com a hipótese;
6. manter ou reverter a alteração.

Com o Ansible, consigo repetir a mudança. Eu manteria a definição no controle de versão para poder revisar o diff antes de aplicar a proposta do agente e reverter a alteração se necessário.

## Limites que eu manteria

Dar acesso operacional a um agente sem restrições é uma forma rápida de criar um incidente. Eu começaria com permissões de leitura e coleta. Para alterações, exigiria:

- ambiente de teste ou alvo explicitamente selecionado;
- credenciais com menor privilégio;
- diff antes da execução;
- validação de sintaxe e testes do playbook;
- registro das ações;
- confirmação humana para mudanças de rede, dados ou disponibilidade.

Também separaria o agente que investiga do agente ou operador que aplica. Essa separação reduz a chance de uma interpretação errada virar uma mudança permanente.

## Onde está o ganho

O ganho de tempo aparece no troubleshooting repetitivo: ajustar uma consulta, incluir um campo, corrigir um label ou melhorar um dashboard. O agente consegue fazer várias iterações enquanto o operador observa o efeito.

Isso não substitui conhecimento de observabilidade. Ainda é preciso saber qual sinal representa o comportamento do sistema, distinguir ausência de dados de ausência de problema e evitar dashboards que apenas acumulam gráficos.

Eu deixaria o agente explorar as hipóteses e usaria o Ansible para repetir cada ajuste. Com os logs e as métricas à vista, cabe a uma pessoa decidir se a mudança fica.
