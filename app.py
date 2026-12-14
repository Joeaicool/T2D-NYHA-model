"""Serve the two locked study equations. The browser performs all calculations."""
from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(page_title="NYHA class III or IV | Type 2 diabetes", layout="wide",
                   initial_sidebar_state="collapsed")
st.markdown("""<style>
[data-testid="stMainBlockContainer"] {max-width: 1090px; padding: 3.7rem 1rem 0;}
@media(max-width:670px){[data-testid="stMainBlockContainer"] {padding: 3.4rem .45rem 0;}}
</style>""", unsafe_allow_html=True)
base = Path(__file__).resolve().parent
ui = (base / "calculator.html").read_text(encoding="utf-8")
model = (base / "model.js").read_text(encoding="utf-8")
components.html(ui.replace('<script src="model.js"></script>', '<script>'+model+'</script>'),
                height=1170, scrolling=True)
