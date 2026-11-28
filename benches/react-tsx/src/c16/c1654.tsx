import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4963 } from '../c49/c4963';
import { Component4964 } from '../c49/c4964';
import { Component4965 } from '../c49/c4965';

interface Item1654<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1654 { Compact, Expanded, Hidden }

export interface Component1654Props extends BaseProps {
  label?: string;
  initialMode?: Mode1654;
  children?: ReactNode;
}

function computeItems1654(seed: number, size: number): Item1654[] {
  const items: Item1654[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 344) % 997 });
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

export function Component1654({ id, depth, className, onSelect, label = 'Component 1654', initialMode = Mode1654.Compact }: Component1654Props) {
  const [mode, setMode] = useState<Mode1654>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1654(344, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1654.Compact ? Mode1654.Expanded : Mode1654.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1654.Hidden) return null;

  return (
    <section className={classNames('component-1654', className, mode === Mode1654.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1654.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4963 id={id + '-4963'} depth={depth + 1} onSelect={onSelect} />
        <Component4964 id={id + '-4964'} depth={depth + 1} onSelect={onSelect} />
        <Component4965 id={id + '-4965'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
