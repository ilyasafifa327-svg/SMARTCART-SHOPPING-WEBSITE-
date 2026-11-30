/*
  EDUCATIONAL REFERENCE ONLY — not used by the live SmartCart router.
  SmartCart itself uses React Router v6 element syntax in App.jsx.

  React Router v5 — component prop:
  <Route path="/about" component={About} />
  The router creates/renders the component for the matching route.
  Avoid this legacy syntax in a v6/v7 application.

  React Router v5 — render prop:
  <Route path="/welcome" render={(props) => <Welcome {...props} extra="Hi" />} />
  The render callback lets you pass custom props and use route props.

  React Router v6/v7 — element prop:
  <Route path="/about" element={<About />} />
  Pass a React element. Use normal JSX props: element={<Welcome extra="Hi" />}

  Quick comparison:
  - v5 component: component reference; router creates the component.
  - v5 render: callback; useful for inline logic/custom props.
  - v6/v7 element: JSX element; modern route declaration.
  - Do not combine v5 component/render props with a v6/v7 router.
*/
export default function RouterPropsComparison() {
  return <section>
    <h2>React Router route props — version comparison</h2>
    <p>This is a learning reference. See the comments above for the three version-labelled examples.</p>
  </section>
}
