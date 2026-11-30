-- El cronograma pasa a ser gratis (como el Resumen y el Checklist).
-- Antes solo se podía leer y guardar con el plan pagado (wedding_is_paid).
-- Ahora basta con ser el autor y que la boda sea tuya.

DROP POLICY IF EXISTS "own timeline" ON public.timeline_items;
CREATE POLICY "own timeline" ON public.timeline_items FOR ALL TO authenticated
  USING (auth.uid() = user_id AND public.owns_wedding(wedding_id))
  WITH CHECK (auth.uid() = user_id AND public.owns_wedding(wedding_id));
