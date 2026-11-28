import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2293 } from '../c22/c2293';
import { Component2294 } from '../c22/c2294';
import { Component2295 } from '../c22/c2295';

interface Item764<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode764 { Compact, Expanded, Hidden }

export interface Component764Props extends BaseProps {
  label?: string;
  initialMode?: Mode764;
  children?: ReactNode;
}

function computeItems764(seed: number, size: number): Item764[] {
  const items: Item764[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 373) % 997 });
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

export function Component764({ id, depth, className, onSelect, label = 'Component 764', initialMode = Mode764.Compact }: Component764Props) {
  const [mode, setMode] = useState<Mode764>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems764(373, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode764.Compact ? Mode764.Expanded : Mode764.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode764.Hidden) return null;

  return (
    <section className={classNames('component-764', className, mode === Mode764.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode764.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2293 id={id + '-2293'} depth={depth + 1} onSelect={onSelect} />
        <Component2294 id={id + '-2294'} depth={depth + 1} onSelect={onSelect} />
        <Component2295 id={id + '-2295'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
