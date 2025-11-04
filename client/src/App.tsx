import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import AlunosAdmin from "@/pages/admin/Alunos";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Cursos from "./pages/Cursos";
import CursoDetalhes from "./pages/CursoDetalhes";
import Depoimentos from "./pages/Depoimentos";
import FAQ from "./pages/FAQ";
import Contato from "./pages/Contato";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminCursos from "./pages/admin/Cursos";
import AdminDepoimentos from "./pages/admin/Depoimentos";
import AdminContatos from "@/pages/admin/Contatos";
import AdminMentorias from "@/pages/admin/Mentorias";
import AdminConsultorias from "@/pages/admin/Consultorias";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/cursos"} component={Cursos} />
      <Route path={"/cursos/:id"} component={CursoDetalhes} />
      <Route path={"/depoimentos"} component={Depoimentos} />
      <Route path={"/faq"} component={FAQ} />
      <Route path={"/contato"} component={Contato} />
      <Route path={"/admin"} component={AdminDashboard} />
      <Route path={"/admin/cursos"} component={AdminCursos} />
      <Route path={"/admin/depoimentos"} component={AdminDepoimentos} />
      <Route path={"/admin/contatos"} component={AdminContatos} />
      <Route path={"/admin/alunos"} component={AlunosAdmin} />
      <Route path={"/admin/mentorias"} component={AdminMentorias} />
      <Route path={"/admin/consultorias"} component={AdminConsultorias} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
