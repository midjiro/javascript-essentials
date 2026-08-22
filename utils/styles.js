export function attachStyles(shadow, href, ...nodes) {
    const styles = document.createElement('link');
    styles.rel = 'stylesheet';
    styles.href = href;
    shadow.append(styles, ...nodes);
}
