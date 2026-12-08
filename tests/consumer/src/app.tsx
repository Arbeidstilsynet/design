import {
  Alert,
  Button,
  FilePicker,
  Header,
} from "@arbeidstilsynet/design-react";

export function App() {
  return (
    <>
      <Header />
      <Button variant="primary" data-color="korall">
        Click me
      </Button>
      <Alert data-color="warning">Alert</Alert>
      <FilePicker files={[]} errors={[]} onAdd={() => {}} onRemove={() => {}}>
        <FilePicker.Dropzone />
        <FilePicker.Files />
      </FilePicker>
    </>
  );
}
