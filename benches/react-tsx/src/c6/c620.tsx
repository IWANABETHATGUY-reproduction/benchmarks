import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1861 } from '../c18/c1861';
import { Component1862 } from '../c18/c1862';
import { Component1863 } from '../c18/c1863';

interface Item620<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode620 { Compact, Expanded, Hidden }

export interface Component620Props extends BaseProps {
  label?: string;
  initialMode?: Mode620;
  children?: ReactNode;
}

function computeItems620(seed: number, size: number): Item620[] {
  const items: Item620[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 954) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component620({ id, depth, className, onSelect, label = 'Component 620', initialMode = Mode620.Compact }: Component620Props) {
  const [mode, setMode] = useState<Mode620>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems620(954, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode620.Compact ? Mode620.Expanded : Mode620.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode620.Hidden) return null;

  return (
    <section className={classNames('component-620', className, mode === Mode620.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode620.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1861 id={id + '-1861'} depth={depth + 1} onSelect={onSelect} />
        <Component1862 id={id + '-1862'} depth={depth + 1} onSelect={onSelect} />
        <Component1863 id={id + '-1863'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
