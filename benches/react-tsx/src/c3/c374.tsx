import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1123 } from '../c11/c1123';
import { Component1124 } from '../c11/c1124';
import { Component1125 } from '../c11/c1125';

interface Item374<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode374 { Compact, Expanded, Hidden }

export interface Component374Props extends BaseProps {
  label?: string;
  initialMode?: Mode374;
  children?: ReactNode;
}

function computeItems374(seed: number, size: number): Item374[] {
  const items: Item374[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 561) % 997 });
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

export function Component374({ id, depth, className, onSelect, label = 'Component 374', initialMode = Mode374.Compact }: Component374Props) {
  const [mode, setMode] = useState<Mode374>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems374(561, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode374.Compact ? Mode374.Expanded : Mode374.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode374.Hidden) return null;

  return (
    <section className={classNames('component-374', className, mode === Mode374.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode374.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1123 id={id + '-1123'} depth={depth + 1} onSelect={onSelect} />
        <Component1124 id={id + '-1124'} depth={depth + 1} onSelect={onSelect} />
        <Component1125 id={id + '-1125'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
