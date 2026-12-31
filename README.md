# Your Virtual Office

**A client wants to renew a contract. Who needs to weigh in before you can decide?**

[Run locally](#run-locally) · [Walkthrough](#walk-through-the-demo) · [Browser storage](#browser-storage) · [Português](PRODUCT.pt-BR.md)

Follow one request through a fictional office of ten people. In **Daily brief**, choose **View renewal** to see what each person contributes.

```mermaid
flowchart LR
  A["Ana · Client Services"] --> B["Lia · Finance"]
  A --> C["Caio · Legal"]
  B --> D["Morgan · Chief of Staff"]
  C --> D
```

Lia checks costs and timing. Caio reviews the terms. Morgan combines their findings into a recommendation. The final decision stays with you.

> **Interactive demo.** The interface is in English. All names, projects and amounts are fictional. There is no sign-in, agent execution or live approval. Use sample data only.

For a different scenario, [try the morning briefing in your browser](https://rodrigocarraresi.com/en/projects/your-virtual-office/). You have 30 minutes before your first meeting. Morgan ranks three decisions and drafts a reply. You decide what to approve. The simulation sends nothing.

## Run locally

The app uses plain HTML, CSS and JavaScript. No build, package installation, account or API key is required. With Python 3 installed, run this command from the project directory.

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open [Your Virtual Office](http://127.0.0.1:8765/) in a browser. Press Ctrl+C in the terminal to stop the server. Keep the development server on the loopback address.

## Walk through the demo

1. In **Virtual office**, select a person to see their role, current task and open items.
2. Open **Daily brief** and choose **View renewal**. Select each stage to follow Ana’s request through Finance and Legal to Morgan, the Chief of Staff.
3. Compare **Approvals** with **Needs your attention**. The first shows read-only examples. The second lets you add, edit, review, reopen and delete your own local items. Marking an item as reviewed has no effect outside the browser.

## What the prototype does

| View | Behavior |
| --- | --- |
| Finance | Displays fictional monthly amounts in Brazilian reais (BRL). The figures are illustrative and unsuitable for financial decisions. |
| Chat with Morgan | Shows a fixed scripted reply. Leaving the view or reloading clears the conversation. No AI runs and no message is sent. |
| Local notes | Saves manual notes by agent or project. Agents cannot access them. |
| Usage | Estimates token costs from counts and prices you enter. There is no metering or billing. |
| Communications | Illustrates a workflow. It reads no events and sends no requests. |
| Limits | Describes a proposed policy. No runner enforces it. |

Your Virtual Office is independent of Paperclip and QVAC. This demo has no integration with either project and claims no endorsement.

## Browser storage

Only manual items and notes persist. The app uses `localStorage` under `rpc-office-local-v1` in the current browser profile and origin (scheme, host and port). Returning to the same origin can reveal earlier entries. Use a separate browser profile for demonstrations and enter fictional data only.

The app provides no encryption, backup or synchronization. Clearing site data can erase records. If the app cannot read the saved collection, it blocks writes to avoid overwriting it.

## Development and tests

- `index.html` loads the three stylesheets, then `demo-data.js`, `app.js` and `local-features.js` in order.
- `demo-data.js` defines the team and reporting relationships. `app.js` renders seven core views. `local-features.js` adds five more and handles browser storage and the calculator.
- Stored note categories retain the original values `Agente` and `Projeto`. The interface displays **Agent** and **Project** without migrating saved data.
- `run-policy.mjs` exports the standalone evaluator `avaliarExecucao`. Its original field names, including `permitir` and `motivo`, remain in place. The reason text is in English. The browser does not load this module.

Run all three test scripts from the project directory with Node.js. They use only built-in modules.

```sh
node test.mjs
node local-features.test.mjs
node run-policy.test.mjs
```

The scripts cover core views, the sample workflow, local storage error handling and policy decisions. They use simulated browser objects and source checks. They do not verify visual layout, accessibility, security or production readiness.

## Product discovery

[Product discovery in Brazilian Portuguese](PRODUCT.pt-BR.md) outlines hypotheses and questions for user research. It makes no implementation or release commitments.

## License

MIT. See [LICENSE](LICENSE).
