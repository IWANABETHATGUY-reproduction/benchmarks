import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component136 } from '../c1/c136';
import { Component137 } from '../c1/c137';
import { Component138 } from '../c1/c138';

interface Item45<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode45 { Compact, Expanded, Hidden }

export interface Component45Props extends BaseProps {
  label?: string;
  initialMode?: Mode45;
  children?: ReactNode;
}

function computeItems45(seed: number, size: number): Item45[] {
  const items: Item45[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 127) % 997 });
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

export function Component45({ id, depth, className, onSelect, label = 'Component 45', initialMode = Mode45.Compact }: Component45Props) {
  const [mode, setMode] = useState<Mode45>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems45(127, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode45.Compact ? Mode45.Expanded : Mode45.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode45.Hidden) return null;

  return (
    <section className={classNames('component-45', className, mode === Mode45.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode45.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component136 id={id + '-136'} depth={depth + 1} onSelect={onSelect} />
        <Component137 id={id + '-137'} depth={depth + 1} onSelect={onSelect} />
        <Component138 id={id + '-138'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
