import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component199 } from '../c1/c199';
import { Component200 } from '../c2/c200';
import { Component201 } from '../c2/c201';

interface Item66<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode66 { Compact, Expanded, Hidden }

export interface Component66Props extends BaseProps {
  label?: string;
  initialMode?: Mode66;
  children?: ReactNode;
}

function computeItems66(seed: number, size: number): Item66[] {
  const items: Item66[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 881) % 997 });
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

export function Component66({ id, depth, className, onSelect, label = 'Component 66', initialMode = Mode66.Compact }: Component66Props) {
  const [mode, setMode] = useState<Mode66>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems66(881, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode66.Compact ? Mode66.Expanded : Mode66.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode66.Hidden) return null;

  return (
    <section className={classNames('component-66', className, mode === Mode66.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode66.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component199 id={id + '-199'} depth={depth + 1} onSelect={onSelect} />
        <Component200 id={id + '-200'} depth={depth + 1} onSelect={onSelect} />
        <Component201 id={id + '-201'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
