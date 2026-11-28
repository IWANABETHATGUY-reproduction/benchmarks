import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1117 } from '../c11/c1117';
import { Component1118 } from '../c11/c1118';
import { Component1119 } from '../c11/c1119';

interface Item372<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode372 { Compact, Expanded, Hidden }

export interface Component372Props extends BaseProps {
  label?: string;
  initialMode?: Mode372;
  children?: ReactNode;
}

function computeItems372(seed: number, size: number): Item372[] {
  const items: Item372[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 557) % 997 });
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

export function Component372({ id, depth, className, onSelect, label = 'Component 372', initialMode = Mode372.Compact }: Component372Props) {
  const [mode, setMode] = useState<Mode372>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems372(557, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode372.Compact ? Mode372.Expanded : Mode372.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode372.Hidden) return null;

  return (
    <section className={classNames('component-372', className, mode === Mode372.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode372.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1117 id={id + '-1117'} depth={depth + 1} onSelect={onSelect} />
        <Component1118 id={id + '-1118'} depth={depth + 1} onSelect={onSelect} />
        <Component1119 id={id + '-1119'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
