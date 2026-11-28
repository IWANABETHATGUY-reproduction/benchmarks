import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2773 } from '../c27/c2773';
import { Component2774 } from '../c27/c2774';
import { Component2775 } from '../c27/c2775';

interface Item924<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode924 { Compact, Expanded, Hidden }

export interface Component924Props extends BaseProps {
  label?: string;
  initialMode?: Mode924;
  children?: ReactNode;
}

function computeItems924(seed: number, size: number): Item924[] {
  const items: Item924[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 658) % 997 });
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

export function Component924({ id, depth, className, onSelect, label = 'Component 924', initialMode = Mode924.Compact }: Component924Props) {
  const [mode, setMode] = useState<Mode924>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems924(658, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode924.Compact ? Mode924.Expanded : Mode924.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode924.Hidden) return null;

  return (
    <section className={classNames('component-924', className, mode === Mode924.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode924.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2773 id={id + '-2773'} depth={depth + 1} onSelect={onSelect} />
        <Component2774 id={id + '-2774'} depth={depth + 1} onSelect={onSelect} />
        <Component2775 id={id + '-2775'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
