import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2926 } from '../c29/c2926';
import { Component2927 } from '../c29/c2927';
import { Component2928 } from '../c29/c2928';

interface Item975<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode975 { Compact, Expanded, Hidden }

export interface Component975Props extends BaseProps {
  label?: string;
  initialMode?: Mode975;
  children?: ReactNode;
}

function computeItems975(seed: number, size: number): Item975[] {
  const items: Item975[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 930) % 997 });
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

export function Component975({ id, depth, className, onSelect, label = 'Component 975', initialMode = Mode975.Compact }: Component975Props) {
  const [mode, setMode] = useState<Mode975>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems975(930, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode975.Compact ? Mode975.Expanded : Mode975.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode975.Hidden) return null;

  return (
    <section className={classNames('component-975', className, mode === Mode975.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode975.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2926 id={id + '-2926'} depth={depth + 1} onSelect={onSelect} />
        <Component2927 id={id + '-2927'} depth={depth + 1} onSelect={onSelect} />
        <Component2928 id={id + '-2928'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
