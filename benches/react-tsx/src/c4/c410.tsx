import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1231 } from '../c12/c1231';
import { Component1232 } from '../c12/c1232';
import { Component1233 } from '../c12/c1233';

interface Item410<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode410 { Compact, Expanded, Hidden }

export interface Component410Props extends BaseProps {
  label?: string;
  initialMode?: Mode410;
  children?: ReactNode;
}

function computeItems410(seed: number, size: number): Item410[] {
  const items: Item410[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 799) % 997 });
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

export function Component410({ id, depth, className, onSelect, label = 'Component 410', initialMode = Mode410.Compact }: Component410Props) {
  const [mode, setMode] = useState<Mode410>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems410(799, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode410.Compact ? Mode410.Expanded : Mode410.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode410.Hidden) return null;

  return (
    <section className={classNames('component-410', className, mode === Mode410.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode410.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1231 id={id + '-1231'} depth={depth + 1} onSelect={onSelect} />
        <Component1232 id={id + '-1232'} depth={depth + 1} onSelect={onSelect} />
        <Component1233 id={id + '-1233'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
