import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2473 } from '../c24/c2473';
import { Component2474 } from '../c24/c2474';
import { Component2475 } from '../c24/c2475';

interface Item824<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode824 { Compact, Expanded, Hidden }

export interface Component824Props extends BaseProps {
  label?: string;
  initialMode?: Mode824;
  children?: ReactNode;
}

function computeItems824(seed: number, size: number): Item824[] {
  const items: Item824[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 226) % 997 });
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

export function Component824({ id, depth, className, onSelect, label = 'Component 824', initialMode = Mode824.Compact }: Component824Props) {
  const [mode, setMode] = useState<Mode824>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems824(226, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode824.Compact ? Mode824.Expanded : Mode824.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode824.Hidden) return null;

  return (
    <section className={classNames('component-824', className, mode === Mode824.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode824.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2473 id={id + '-2473'} depth={depth + 1} onSelect={onSelect} />
        <Component2474 id={id + '-2474'} depth={depth + 1} onSelect={onSelect} />
        <Component2475 id={id + '-2475'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
