import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component709 } from '../c7/c709';
import { Component710 } from '../c7/c710';
import { Component711 } from '../c7/c711';

interface Item236<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode236 { Compact, Expanded, Hidden }

export interface Component236Props extends BaseProps {
  label?: string;
  initialMode?: Mode236;
  children?: ReactNode;
}

function computeItems236(seed: number, size: number): Item236[] {
  const items: Item236[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 374) % 997 });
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

export function Component236({ id, depth, className, onSelect, label = 'Component 236', initialMode = Mode236.Compact }: Component236Props) {
  const [mode, setMode] = useState<Mode236>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems236(374, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode236.Compact ? Mode236.Expanded : Mode236.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode236.Hidden) return null;

  return (
    <section className={classNames('component-236', className, mode === Mode236.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode236.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component709 id={id + '-709'} depth={depth + 1} onSelect={onSelect} />
        <Component710 id={id + '-710'} depth={depth + 1} onSelect={onSelect} />
        <Component711 id={id + '-711'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
