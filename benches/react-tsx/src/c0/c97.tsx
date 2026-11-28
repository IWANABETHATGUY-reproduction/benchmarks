import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component292 } from '../c2/c292';
import { Component293 } from '../c2/c293';
import { Component294 } from '../c2/c294';

interface Item97<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode97 { Compact, Expanded, Hidden }

export interface Component97Props extends BaseProps {
  label?: string;
  initialMode?: Mode97;
  children?: ReactNode;
}

function computeItems97(seed: number, size: number): Item97[] {
  const items: Item97[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 67) % 997 });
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

export function Component97({ id, depth, className, onSelect, label = 'Component 97', initialMode = Mode97.Compact }: Component97Props) {
  const [mode, setMode] = useState<Mode97>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems97(67, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode97.Compact ? Mode97.Expanded : Mode97.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode97.Hidden) return null;

  return (
    <section className={classNames('component-97', className, mode === Mode97.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode97.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component292 id={id + '-292'} depth={depth + 1} onSelect={onSelect} />
        <Component293 id={id + '-293'} depth={depth + 1} onSelect={onSelect} />
        <Component294 id={id + '-294'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
