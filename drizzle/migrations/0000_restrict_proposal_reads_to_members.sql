DROP POLICY IF EXISTS "Authenticated can read proposals" ON public.proposals;
CREATE POLICY "Members can read proposals" ON public.proposals FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM public.profiles p WHERE p.user_id = auth.uid()));
DROP POLICY IF EXISTS "Authenticated can read comments" ON public.proposal_comments;
CREATE POLICY "Members can read comments" ON public.proposal_comments FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM public.profiles p WHERE p.user_id = auth.uid()));