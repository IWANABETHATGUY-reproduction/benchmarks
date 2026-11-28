import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component307 } from '../c3/c307';
import { Component308 } from '../c3/c308';
import { Component309 } from '../c3/c309';

interface Item102<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode102 { Compact, Expanded, Hidden }

export interface Component102Props extends BaseProps {
  label?: string;
  initialMode?: Mode102;
  children?: ReactNode;
}

function computeItems102(seed: number, size: number): Item102[] {
  const items: Item102[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 508) % 997 });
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

export function Component102({ id, depth, className, onSelect, label = 'Component 102', initialMode = Mode102.Compact }: Component102Props) {
  const [mode, setMode] = useState<Mode102>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems102(508, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode102.Compact ? Mode102.Expanded : Mode102.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode102.Hidden) return null;

  return (
    <section className={classNames('component-102', className, mode === Mode102.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode102.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component307 id={id + '-307'} depth={depth + 1} onSelect={onSelect} />
        <Component308 id={id + '-308'} depth={depth + 1} onSelect={onSelect} />
        <Component309 id={id + '-309'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
